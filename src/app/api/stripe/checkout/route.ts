import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { stripe, getPlanPriceId } from "@/lib/stripe";
import { handleApiError, ApiError } from "@/lib/api-error";
import { getFxRates } from "@/lib/fx";
import { convertMinor, getProPrices, PASS_MONTHS, type Currency } from "@/lib/pricing";

// New shape (Pricing / Checkout pages): { plan: "pro", period: "monthly" | "pass", currency }.
// Legacy shape still accepted: { plan, yearly }.
const schema = z.object({
  plan: z.string().min(1, "Plan is required"),
  period: z.enum(["monthly", "pass"]).optional(),
  currency: z.enum(["GBP", "USD", "INR"]).default("GBP"),
  yearly: z.boolean().default(false),
});

export async function POST(req: NextRequest) {
  try {
    if (!stripe) {
      return NextResponse.json(
        { error: "Payments aren't set up yet. Please try again later." },
        { status: 503 }
      );
    }

    const sessionUser = await requireUser();
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) throw new ApiError("Invalid plan selection", 400);
    const { plan, yearly } = parsed.data;
    const period = parsed.data.period;
    const currency = parsed.data.currency as Currency;

    const user = await prisma.user.findUniqueOrThrow({ where: { id: sessionUser.id } });

    const activeSub = await prisma.subscription.findFirst({
      where: { userId: user.id, status: { in: ["active", "trialing"] }, NOT: { interval: "pass" } },
    });
    if (activeSub) {
      throw new ApiError(
        "You already have an active subscription. Manage it from My account › Billing.",
        400
      );
    }

    let customerId = user.stripeCustomerId;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name ?? undefined,
        metadata: { userId: user.id },
      });
      customerId = customer.id;
      await prisma.user.update({ where: { id: user.id }, data: { stripeCustomerId: customerId } });
    }

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    const common = {
      customer: customerId,
      client_reference_id: user.id,
      success_url: `${baseUrl}/dashboard?upgraded=1`,
      cancel_url: `${baseUrl}/pricing?cancelled=1`,
      allow_promotion_codes: true,
    } as const;

    // ── Legacy: fixed Stripe price IDs (monthly / yearly) ──────────────────
    if (!period) {
      const priceId = await getPlanPriceId(plan, yearly);
      if (!priceId) throw new ApiError("This plan isn't available for checkout yet", 400);
      const s = await stripe.checkout.sessions.create({
        ...common,
        mode: "subscription",
        line_items: [{ price: priceId, quantity: 1 }],
        subscription_data: { metadata: { userId: user.id, plan } },
      });
      return NextResponse.json({ url: s.url });
    }

    if (plan !== "pro") throw new ApiError("This plan isn't available", 400);

    const prices = await getProPrices();
    const gbpMinor = period === "monthly" ? prices.monthly : prices.pass;
    const fx = await getFxRates();
    if (currency !== "GBP" && !fx.live) {
      throw new ApiError(
        "We can't get today's exchange rate right now. Please pay in pounds, or try again shortly.",
        503
      );
    }
    const amount = convertMinor(gbpMinor, currency, fx);
    const meta = {
      userId: user.id,
      plan: "pro",
      period,
      currency,
      gbpMinor: String(gbpMinor),
      fxRate: currency === "GBP" ? "1" : String(fx[currency]),
      fxDate: fx.date,
    };

    // Monthly in pounds keeps using the admin-managed Stripe price so existing
    // reporting and plan sync keep working.
    if (period === "monthly" && currency === "GBP") {
      const priceId = await getPlanPriceId("pro", false);
      if (priceId) {
        const s = await stripe.checkout.sessions.create({
          ...common,
          mode: "subscription",
          line_items: [{ price: priceId, quantity: 1 }],
          subscription_data: { metadata: meta },
        });
        return NextResponse.json({ url: s.url });
      }
    }

    const planRow = await prisma.plan.findUnique({ where: { planId: "pro" } });
    const product = planRow?.stripeProductId ?? undefined;
    const productData = product ? undefined : { name: "The Sponsor Finder Pro" };

    if (period === "monthly") {
      const s = await stripe.checkout.sessions.create({
        ...common,
        mode: "subscription",
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: currency.toLowerCase(),
              unit_amount: amount,
              recurring: { interval: "month" },
              ...(product ? { product } : { product_data: productData! }),
            },
          },
        ],
        subscription_data: { metadata: meta },
      });
      return NextResponse.json({ url: s.url });
    }

    // 3-month pass: one payment, never renews.
    const s = await stripe.checkout.sessions.create({
      ...common,
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: currency.toLowerCase(),
            unit_amount: amount,
            ...(product
              ? { product }
              : { product_data: { name: `The Sponsor Finder Pro – ${PASS_MONTHS}-month pass` } }),
          },
        },
      ],
      invoice_creation: { enabled: true },
      payment_intent_data: { metadata: { ...meta, kind: "pass" } },
      metadata: { ...meta, kind: "pass", months: String(PASS_MONTHS) },
    });
    return NextResponse.json({ url: s.url });
  } catch (err) {
    return handleApiError(err);
  }
}
