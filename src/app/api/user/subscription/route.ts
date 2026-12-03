import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { handleApiError } from "@/lib/api-error";

// A 3-month pass never renews: once it has ended, and no recurring plan is
// active, move the account back to Free.
async function expireLapsedPass(userId: string) {
  const now = new Date();
  const lapsed = await prisma.subscription.updateMany({
    where: { userId, interval: "pass", status: "active", currentPeriodEnd: { lte: now } },
    data: { status: "expired" },
  });
  if (lapsed.count === 0) return;
  const stillActive = await prisma.subscription.findFirst({
    where: {
      userId,
      OR: [
        { interval: { not: "pass" }, status: { in: ["active", "trialing", "past_due"] } },
        { interval: "pass", status: "active", currentPeriodEnd: { gt: now } },
      ],
    },
  });
  if (!stillActive) {
    await prisma.user.update({
      where: { id: userId },
      data: { subscriptionTier: "free", subscriptionStatus: "expired", monthlyChecksLimit: 5 },
    });
  }
}

export async function GET() {
  try {
    const sessionUser = await requireUser();
    await expireLapsedPass(sessionUser.id);

    const [user, subscription] = await Promise.all([
      prisma.user.findUniqueOrThrow({
        where: { id: sessionUser.id },
        select: { subscriptionTier: true, subscriptionStatus: true, stripeCustomerId: true },
      }),
      // Prefer the active/trialing/past_due subscription; fall back to most recent.
      prisma.subscription
        .findFirst({
          where: {
            userId: sessionUser.id,
            status: { in: ["active", "trialing", "past_due"] },
          },
          orderBy: { createdAt: "desc" },
        })
        .then(
          (found) =>
            found ??
            prisma.subscription.findFirst({
              where: { userId: sessionUser.id },
              orderBy: { createdAt: "desc" },
            })
        ),
    ]);

    return NextResponse.json({
      tier: user.subscriptionTier,
      status: user.subscriptionStatus,
      hasBillingAccount: Boolean(user.stripeCustomerId),
      plan: subscription?.plan ?? null,
      interval: subscription?.interval ?? null,
      currentPeriodEnd: subscription?.currentPeriodEnd ?? null,
      cancelAtPeriodEnd: subscription?.cancelAtPeriodEnd ?? false,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
