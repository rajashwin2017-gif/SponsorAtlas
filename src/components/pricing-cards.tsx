"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, Sparkles, Loader2 } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTier } from "@/hooks/use-tier";

interface ApiPlan {
  planId: string;
  name: string;
  tagline: string | null;
  badge: string | null;
  highlighted: boolean;
  monthlyPriceMinor: number;
  yearlyPriceMinor: number;
  features: string[];
}

interface SubInfo {
  status: string; // "active" | "trialing" | "past_due" | "canceled" | "inactive"
  cancelAtPeriodEnd: boolean;
}

// Feature lists are fixed product decisions — hardcoded here so they are
// always correct regardless of DB state. Prices still come from the API
// so the admin can update them without a redeploy.
const STATIC_FEATURES: Record<string, string[]> = {
  free: [
    "Preview 3 top sponsors per industry",
    "Healthcare, Technology & Hospitality sectors",
    "Top 3 live jobs per featured industry",
    "Basic company information",
    "Industry & location filters",
    "Publicly available sponsor info",
  ],
  pro: [
    "Everything in Free",
    "30 unlocked sponsors per industry across all sectors",
    "Full sponsor profiles & hiring signals",
    "Unlimited search with advanced filters",
    "Live job listings direct from each employer",
    "Save favourite sponsors & jobs",
    "Email job alerts & notifications",
    "Employer activity updates & sponsorship insights",
  ],
  pro_plus: [
    "Everything in Pro",
    "Unlimited access to all 126,000+ sponsors",
    "CSV export of search results",
    "Priority job alerts",
    "Application tracking tools",
    "Priority customer support",
    "Early access to new features",
  ],
};

const FREE_PLAN = {
  planId: "free",
  name: "Free",
  badge: null as string | null,
  highlighted: false,
  monthlyPriceMinor: 0,
  yearlyPriceMinor: 0,
  features: STATIC_FEATURES.free,
};

const FALLBACK_PLANS: ApiPlan[] = [
  {
    planId: "pro",
    name: "Pro",
    tagline: null,
    badge: null,
    highlighted: false,
    monthlyPriceMinor: 649,
    yearlyPriceMinor: 5900,
    features: STATIC_FEATURES.pro,
  },
  {
    planId: "pro_plus",
    name: "Pro Plus+",
    tagline: null,
    badge: "Most Popular",
    highlighted: true,
    monthlyPriceMinor: 949,
    yearlyPriceMinor: 8900,
    features: STATIC_FEATURES.pro_plus,
  },
];

function formatGBP(minor: number): string {
  return `£${(minor / 100).toFixed(2).replace(/\.00$/, "")}`;
}

function yearlySavingPct(monthlyMinor: number, yearlyMinor: number): number {
  if (!monthlyMinor) return 0;
  const equivalentYearly = monthlyMinor * 12;
  if (!equivalentYearly) return 0;
  return Math.max(0, Math.round((1 - yearlyMinor / equivalentYearly) * 100));
}

async function startCheckout(
  planId: string,
  yearly: boolean
): Promise<{ url?: string; error?: string; status?: number }> {
  try {
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: planId, yearly }),
    });
    const data = await res.json();
    return { url: data.url, error: data.error, status: res.status };
  } catch {
    return { error: "Network error" };
  }
}

interface UpgradeConfirm {
  planId: string;
  amountDue: number;
  currency: string;
}

export function PricingCards() {
  const { toast } = useToast();
  const { tier, refetch: refetchTier } = useTier();
  const router = useRouter();
  const [plans, setPlans] = useState<ApiPlan[]>([]);
  const [subInfo, setSubInfo] = useState<SubInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [yearly, setYearly] = useState(false);
  const [upgradeConfirm, setUpgradeConfirm] = useState<UpgradeConfirm | null>(null);

  useEffect(() => {
    fetch("/api/plans")
      .then((r) => (r.ok ? r.json() : []))
      .then((data: ApiPlan[]) => {
        // Free is always rendered from FREE_PLAN; drop any "free" row the admin created.
        const paid = data.filter((p) => p.planId !== "free");
        const base = paid.length ? paid : FALLBACK_PLANS;
        setPlans(base.map((p) => ({ ...p, features: STATIC_FEATURES[p.planId] ?? p.features })));
      })
      .catch(() => setPlans(FALLBACK_PLANS))
      .finally(() => setLoading(false));

    // Fetch subscription status so we can show upgrade vs switch CTA.
    fetch("/api/user/subscription")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => data && setSubInfo({ status: data.status, cancelAtPeriodEnd: data.cancelAtPeriodEnd }))
      .catch(() => {});
  }, []);

  const hasActiveSub =
    subInfo?.status === "active" ||
    subInfo?.status === "trialing" ||
    subInfo?.status === "past_due";

  // Step 2 — execute: called after user confirms the upgrade modal, or
  // immediately for downgrades.
  async function executePlanChange(planId: string) {
    setLoadingPlan(planId);
    const res = await fetch("/api/stripe/change-plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: planId, yearly }),
    });
    const data = await res.json().catch(() => ({}));
    setLoadingPlan(null);
    setUpgradeConfirm(null);

    if (res.ok) {
      await refetchTier();
      toast(`Switched to ${data.plan ?? planId}. Your billing has been updated.`, "success");
      router.push("/dashboard");
    } else if (res.status === 401) {
      toast("Please sign in to change your plan.", "info");
      router.push("/login?callbackUrl=/pricing");
    } else {
      toast(data.error ?? "Could not switch plan. Please try again.", "error");
    }
  }

  async function handleCta(planId: string) {
    if (planId === "free") {
      toast("You're on the Free plan. Start searching!", "success");
      return;
    }

    setLoadingPlan(planId);

    // Existing active subscriber → always switch in-place via change-plan.
    // For upgrades, first fetch the proration preview so the user sees exactly
    // what they'll be charged before we mutate anything in Stripe.
    if (hasActiveSub && tier !== "free") {
      // Step 1 — preview: find out if this is an upgrade and how much is due.
      const preview = await fetch("/api/stripe/change-plan/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planId, yearly }),
      }).then((r) => r.json()).catch(() => null);

      setLoadingPlan(null);

      if (!preview) {
        toast("Could not calculate upgrade cost. Please try again.", "error");
        return;
      }

      if (preview.isUpgrade && preview.amountDue > 0) {
        // Show confirmation modal — do NOT charge yet.
        setUpgradeConfirm({ planId, amountDue: preview.amountDue, currency: preview.currency });
        return;
      }

      // Downgrade (or £0 proration) — execute immediately, no confirmation needed.
      await executePlanChange(planId);
      return;
    }

    // New subscriber → standard Stripe Checkout flow.
    const result = await startCheckout(planId, yearly);
    setLoadingPlan(null);

    if (result.url) {
      window.location.href = result.url;
    } else if (result.status === 401) {
      toast("Please sign in or register to upgrade.", "info");
      window.location.href = "/login?callbackUrl=/pricing";
    } else {
      toast(
        result.error ?? "This plan isn't available for checkout yet. Please check back soon.",
        "info"
      );
    }
  }

  if (loading) {
    return <p className="py-10 text-center text-sm text-muted-foreground">Loading plans…</p>;
  }

  const allPlans = [FREE_PLAN, ...plans];

  return (
    <div>
      {/* Billing toggle */}
      <div className="mb-10 flex justify-center">
        <div role="group" aria-label="Billing period" className="flex items-center gap-0.5 rounded-full border border-sand-400 bg-white p-1">
          {[
            { v: false, label: "Monthly" },
            { v: true, label: "Yearly" },
          ].map((o) => (
            <button
              key={o.label}
              type="button"
              aria-pressed={yearly === o.v}
              onClick={() => setYearly(o.v)}
              className={cn(
                "min-h-9 rounded-full px-4 text-sm font-bold transition-colors",
                yearly === o.v ? "bg-ink text-white" : "text-[#3D3D3D] hover:text-ink"
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {allPlans.map((plan) => {
          const saving = yearlySavingPct(plan.monthlyPriceMinor, plan.yearlyPriceMinor);
          const displayPrice = yearly
            ? formatGBP(plan.yearlyPriceMinor)
            : formatGBP(plan.monthlyPriceMinor);
          const priceSuffix =
            plan.planId === "free" ? "/mo" : yearly ? "/year" : "/mo";
          const altLabel =
            plan.planId === "free"
              ? "or £0/year · Save 0%"
              : yearly
              ? `or ${formatGBP(plan.monthlyPriceMinor)}/mo`
              : `or ${formatGBP(plan.yearlyPriceMinor)}/year · Save ${saving}%`;

          const isCurrentPlan = tier === plan.planId;
          const isBusy = loadingPlan === plan.planId;

          // CTA label: "Current plan" | "Upgrade to X" | "Switch to X" | "Upgrade to X"
          let ctaLabel = `Upgrade to ${plan.name}`;
          if (isCurrentPlan) {
            ctaLabel = "Current plan";
          } else if (hasActiveSub && tier !== "free" && plan.planId !== "free") {
            const planMinor = plans.find((p) => p.planId === plan.planId)?.monthlyPriceMinor ?? 0;
            const currentMinor = plans.find((p) => p.planId === tier)?.monthlyPriceMinor ?? 0;
            ctaLabel = planMinor > currentMinor ? `Upgrade to ${plan.name}` : `Switch to ${plan.name}`;
          }

          return (
            <div
              key={plan.planId}
              className={cn(
                "relative flex flex-col rounded-2xl bg-white p-7",
                plan.highlighted ? "border-2 border-ink shadow-[0_18px_40px_-24px_rgba(20,20,20,0.45)]" : "border border-sand-300"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-extrabold">{plan.name}</h3>
                {isCurrentPlan ? (
                  <span className="rounded-md bg-ink px-2.5 py-1 text-xs font-bold text-white">Current</span>
                ) : plan.badge ? (
                  <span className="rounded-md bg-red-600 px-2.5 py-1 text-xs font-bold text-white">{plan.badge}</span>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col">
                <div className="mt-4">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-4xl font-extrabold tabular">{displayPrice}</span>
                    <span className="text-sm text-[#5A5A5A]">{priceSuffix}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-[#5A5A5A]">
                    {plan.planId === "free" ? "Free forever. No card needed." : altLabel}
                  </p>
                </div>

                {plan.planId === "free" ? (
                  isCurrentPlan ? (
                    <Button variant="outline" className="mt-6 w-full" disabled>
                      Current plan
                    </Button>
                  ) : (
                    <Link
                      href="/register"
                      className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-[10px] border-[1.5px] border-ink px-4 text-base font-bold text-ink transition-colors hover:bg-ink hover:text-white"
                    >
                      Start free
                    </Link>
                  )
                ) : isCurrentPlan ? (
                  <Button variant="outline" className="mt-6 w-full" disabled>
                    Current plan
                  </Button>
                ) : (
                  <button
                    className={cn(
                      "mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] px-4 text-base font-bold transition-colors disabled:opacity-50",
                      plan.highlighted ? "bg-red-600 text-white hover:bg-red-700" : "bg-ink text-white hover:bg-black"
                    )}
                    disabled={isBusy}
                    onClick={() => handleCta(plan.planId)}
                  >
                    {isBusy ? (
                      <><Loader2 className="size-4 animate-spin" /> Processing…</>
                    ) : (
                      ctaLabel
                    )}
                  </button>
                )}

                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-red-600" aria-hidden />
                      <span className="text-[#3D3D3D]">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Upgrade confirmation modal — shown before any Stripe mutation */}
      {upgradeConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-xl">
            <h2 className="font-heading text-lg font-bold">Confirm upgrade</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              You'll be charged{" "}
              <span className="font-semibold text-foreground">
                {formatGBP(upgradeConfirm.amountDue)}
              </span>{" "}
              now — the prorated difference for the rest of your billing period.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              This will be charged to your card on file.
            </p>
            <div className="mt-6 flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setUpgradeConfirm(null)}
                disabled={!!loadingPlan}
              >
                Cancel
              </Button>
              <Button
                variant="gradient"
                className="flex-1"
                disabled={!!loadingPlan}
                onClick={() => executePlanChange(upgradeConfirm.planId)}
              >
                {loadingPlan ? <><Loader2 className="size-4 animate-spin" /> Processing…</> : "Confirm & pay"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
