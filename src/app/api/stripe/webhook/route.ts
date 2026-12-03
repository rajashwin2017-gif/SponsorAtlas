import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { stripe, getPlanFromPriceId, checksLimitForPlan } from "@/lib/stripe";
import { sendSubscriptionEmail } from "@/lib/email";

async function findUserByCustomerId(customerId: string) {
  return prisma.user.findFirst({ where: { stripeCustomerId: customerId } });
}

async function syncSubscription(subscription: Stripe.Subscription) {
  const customerId = subscription.customer as string;
  const userIdFromMetadata = subscription.metadata?.userId;
  const user = userIdFromMetadata
    ? await prisma.user.findUnique({ where: { id: userIdFromMetadata } })
    : await findUserByCustomerId(customerId);
  if (!user) return;

  const priceId = subscription.items.data[0]?.price.id;
  const mapped = priceId ? await getPlanFromPriceId(priceId) : undefined;
  const plan = mapped?.plan ?? subscription.metadata?.plan ?? "pro";
  const interval = mapped?.interval ?? "month";
  const periodEnd = (subscription as any).current_period_end
    ? new Date((subscription as any).current_period_end * 1000)
    : null;

  await prisma.subscription.upsert({
    where: { stripeSubscriptionId: subscription.id },
    create: {
      userId: user.id,
      stripeSubscriptionId: subscription.id,
      stripePriceId: priceId ?? "",
      plan,
      interval,
      status: subscription.status,
      currentPeriodEnd: periodEnd,
      cancelAtPeriodEnd: subscription.cancel_at_period_end,
    },
    update: {
      stripePriceId: priceId ?? "",
      plan,
      interval,
      status: subscription.status,
      currentPeriodEnd: periodEnd,
      cancelAtPeriodEnd: subscription.cancel_at_period_end,
    },
  });

  const isActive = subscription.status === "active" || subscription.status === "trialing";
  const effectivePlan = isActive ? plan : (await activePassEnd(user.id)) ? "pro" : "free";

  await prisma.user.update({
    where: { id: user.id },
    data: {
      subscriptionTier: effectivePlan,
      subscriptionStatus: subscription.status,
      stripeCustomerId: customerId,
      stripeSubscriptionId: subscription.id,
      monthlyChecksLimit: checksLimitForPlan(effectivePlan),
    },
  });
}


// ── 3-month pass (one-off payment, never renews) ─────────────────────────────

async function activePassEnd(userId: string): Promise<Date | null> {
  const pass = await prisma.subscription.findFirst({
    where: { userId, interval: "pass", status: "active", currentPeriodEnd: { gt: new Date() } },
    orderBy: { currentPeriodEnd: "desc" },
  });
  return pass?.currentPeriodEnd ?? null;
}

async function grantPass(session: Stripe.Checkout.Session) {
  const userId = session.metadata?.userId ?? session.client_reference_id ?? undefined;
  if (!userId) return;
  const months = Number(session.metadata?.months ?? "3") || 3;
  // A second pass bought before the first ends extends it rather than overlapping.
  const from = (await activePassEnd(userId)) ?? new Date();
  const end = new Date(from);
  end.setMonth(end.getMonth() + months);

  await prisma.subscription.upsert({
    where: { stripeSubscriptionId: `pass_${session.id}` },
    create: {
      userId,
      stripeSubscriptionId: `pass_${session.id}`,
      stripePriceId: "",
      plan: session.metadata?.plan ?? "pro",
      interval: "pass",
      status: "active",
      currentPeriodEnd: end,
      cancelAtPeriodEnd: true,
    },
    update: {},
  });

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return;
  // Don't downgrade someone who also has a higher recurring plan.
  const keepTier = user.subscriptionTier === "pro_plus" && user.subscriptionStatus === "active";
  await prisma.user.update({
    where: { id: userId },
    data: keepTier
      ? {}
      : {
          subscriptionTier: "pro",
          subscriptionStatus: "active",
          monthlyChecksLimit: checksLimitForPlan("pro"),
          stripeCustomerId: (session.customer as string) ?? user.stripeCustomerId,
        },
  });

  if (user.email) {
    await sendSubscriptionEmail(user.email, {
      name: user.name,
      plan: "pro",
      interval: "pass",
      amountMinor: session.amount_total ?? 0,
      currency: session.currency ?? "gbp",
      invoiceUrl: null,
      invoicePdfUrl: null,
    }).catch((err) => console.error("Failed to send pass email:", err));
  }
}

// Recurring plans billed in US$ or ₹ renew at the equivalent of the £ price on
// the renewal date, so re-price the subscription when Stripe announces the
// upcoming invoice.
async function repriceForeignSubscription(invoice: Stripe.Invoice) {
  if (!stripe) return;
  const subId = (invoice as any).subscription ?? (invoice as any).parent?.subscription_details?.subscription;
  if (typeof subId !== "string") return;
  const sub = await stripe.subscriptions.retrieve(subId);
  const currency = sub.metadata?.currency as "USD" | "INR" | undefined;
  const gbpMinor = Number(sub.metadata?.gbpMinor);
  if (!currency || currency === ("GBP" as any) || !gbpMinor) return;
  const { getFxRates } = await import("@/lib/fx");
  const { convertMinor } = await import("@/lib/pricing");
  const fx = await getFxRates();
  if (!fx.live) return; // keep the current amount rather than guess
  const item = sub.items.data[0];
  if (!item) return;
  const amount = convertMinor(gbpMinor, currency, fx);
  if (item.price.unit_amount === amount) return;
  await stripe.subscriptions.update(sub.id, {
    items: [
      {
        id: item.id,
        price_data: {
          currency: currency.toLowerCase(),
          unit_amount: amount,
          recurring: { interval: "month" },
          product: typeof item.price.product === "string" ? item.price.product : item.price.product.id,
        },
      },
    ],
    proration_behavior: "none",
    metadata: { ...sub.metadata, fxRate: String(fx[currency]), fxDate: fx.date },
  });
}

async function markSubscriptionCanceled(subscription: Stripe.Subscription) {
  const user = await findUserByCustomerId(subscription.customer as string);
  if (!user) return;

  await prisma.subscription
    .update({ where: { stripeSubscriptionId: subscription.id }, data: { status: "canceled" } })
    .catch(() => {});

  if (await activePassEnd(user.id)) return; // a paid pass keeps Pro until it ends

  await prisma.user.update({
    where: { id: user.id },
    data: {
      subscriptionTier: "free",
      subscriptionStatus: "canceled",
      monthlyChecksLimit: checksLimitForPlan("free"),
    },
  });
}

async function recordInvoiceAndPayment(invoice: Stripe.Invoice, outcome: "paid" | "failed") {
  const user = await findUserByCustomerId(invoice.customer as string);
  if (!user) return;

  const amount = invoice.amount_paid || invoice.amount_due;

  await prisma.invoice.upsert({
    where: { stripeInvoiceId: invoice.id },
    create: {
      userId: user.id,
      stripeInvoiceId: invoice.id,
      amount,
      currency: invoice.currency,
      status: invoice.status ?? (outcome === "paid" ? "paid" : "open"),
      hostedInvoiceUrl: invoice.hosted_invoice_url ?? undefined,
      pdfUrl: invoice.invoice_pdf ?? undefined,
    },
    update: {
      amount,
      status: invoice.status ?? (outcome === "paid" ? "paid" : "open"),
      hostedInvoiceUrl: invoice.hosted_invoice_url ?? undefined,
      pdfUrl: invoice.invoice_pdf ?? undefined,
    },
  });

  // Webhooks can be redelivered; skip duplicate Payment rows.
  const existingPayment = await prisma.payment.findFirst({ where: { stripeInvoiceId: invoice.id } });
  if (!existingPayment) {
    const paymentIntentId = (invoice as any).payment_intent;
    await prisma.payment.create({
      data: {
        userId: user.id,
        stripePaymentIntentId: typeof paymentIntentId === "string" ? paymentIntentId : undefined,
        stripeInvoiceId: invoice.id,
        amount,
        currency: invoice.currency,
        status: outcome === "paid" ? "succeeded" : "failed",
      },
    });
  }

  if (outcome === "failed") {
    await prisma.user.update({ where: { id: user.id }, data: { subscriptionStatus: "past_due" } });
  }
}

async function syncInvoiceStatus(invoice: Stripe.Invoice) {
  if (!invoice.status) return;
  await prisma.invoice
    .updateMany({
      where: { stripeInvoiceId: invoice.id },
      data: { status: invoice.status },
    })
    .catch(() => {});
}

async function syncRefund(charge: Stripe.Charge) {
  const piId = typeof charge.payment_intent === "string" ? charge.payment_intent : null;
  if (!piId) return;

  await prisma.payment
    .updateMany({
      where: { stripePaymentIntentId: piId },
      data: { status: "refunded" },
    })
    .catch(() => {});

  // charge.invoice is present in the Stripe API response but not in older
  // type definitions — read it defensively via the any cast.
  const invoiceId = (charge as any).invoice;
  if (typeof invoiceId === "string") {
    await prisma.invoice
      .updateMany({
        where: { stripeInvoiceId: invoiceId },
        data: { status: "void" },
      })
      .catch(() => {});
  }
}

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
  }

  const body = await req.text();
  const sig = req.headers.get("stripe-signature") ?? "";

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err: any) {
    console.error("Stripe webhook signature verification failed:", err.message);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.mode === "payment" && session.metadata?.kind === "pass" && session.payment_status === "paid") {
          await grantPass(session);
          break;
        }
        if (typeof session.subscription === "string") {
          const subscription = await stripe.subscriptions.retrieve(session.subscription, {
            expand: ["items.data.price"],
          });
          await syncSubscription(subscription);

          // Send a thank-you email after the first successful checkout.
          const userId = subscription.metadata?.userId;
          const user = userId
            ? await prisma.user.findUnique({ where: { id: userId } })
            : session.customer_email
            ? await prisma.user.findUnique({ where: { email: session.customer_email } })
            : null;

          if (user?.email) {
            const priceId = subscription.items.data[0]?.price.id;
            const mapped = priceId ? await getPlanFromPriceId(priceId) : undefined;
            const plan = mapped?.plan ?? "pro";
            const interval = mapped?.interval ?? "month";
            const amountMinor =
              subscription.items.data[0]?.price.unit_amount ??
              (interval === "year"
                ? (session as any).amount_total
                : (session as any).amount_subtotal) ??
              0;

            // Fetch the latest invoice so we can include View/PDF links in the email.
            let invoiceUrl: string | null = null;
            let invoicePdfUrl: string | null = null;
            const latestInvoiceId = (subscription as any).latest_invoice;
            if (typeof latestInvoiceId === "string") {
              try {
                const invoice = await stripe.invoices.retrieve(latestInvoiceId);
                invoiceUrl = invoice.hosted_invoice_url ?? null;
                invoicePdfUrl = invoice.invoice_pdf ?? null;
              } catch {
                // Non-fatal — email sends without invoice links
              }
            }

            await sendSubscriptionEmail(user.email, {
              name: user.name,
              plan,
              interval,
              amountMinor,
              currency: subscription.currency ?? "gbp",
              invoiceUrl,
              invoicePdfUrl,
            }).catch((err) =>
              console.error("Failed to send subscription email:", err)
            );
          }
        }
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated": {
        await syncSubscription(event.data.object as Stripe.Subscription);
        break;
      }

      case "customer.subscription.deleted": {
        await markSubscriptionCanceled(event.data.object as Stripe.Subscription);
        break;
      }

      case "invoice.upcoming": {
        await repriceForeignSubscription(event.data.object as Stripe.Invoice);
        break;
      }

      case "invoice.paid": {
        await recordInvoiceAndPayment(event.data.object as Stripe.Invoice, "paid");
        break;
      }

      case "invoice.payment_failed": {
        await recordInvoiceAndPayment(event.data.object as Stripe.Invoice, "failed");
        break;
      }

      // Keep invoice status in sync with Stripe Dashboard actions.
      case "invoice.voided":
      case "invoice.marked_uncollectible": {
        await syncInvoiceStatus(event.data.object as Stripe.Invoice);
        break;
      }

      // Sync refunds issued via Stripe Dashboard or disputes.
      case "charge.refunded": {
        await syncRefund(event.data.object as Stripe.Charge);
        break;
      }

      default:
        break;
    }
  } catch (err) {
    console.error(`Error handling Stripe webhook event ${event.type}:`, err);
    return NextResponse.json({ error: "Webhook handler error" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
