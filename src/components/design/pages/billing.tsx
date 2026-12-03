"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDC } from "@/components/design/dc-runtime";
import { PricingLogic } from "@/components/design/logic/Pricing";
import { CheckoutLogic } from "@/components/design/logic/Checkout";
import { PricingView } from "@/components/design/views/Pricing";
import { CheckoutView } from "@/components/design/views/Checkout";

export type PriceProps = {
  gbp: { pm: number; pp: number; xm: number; xp: number };
  fx: { GBP: 1; USD: number; INR: number };
};

export function PricingPage(props: PriceProps) {
  const v = useDC(PricingLogic, props);
  return <PricingView v={{ ...v, checkoutHref: `/checkout?period=${v.monthly ? "monthly" : "pass"}` }} />;
}

export function CheckoutPage(props: PriceProps & { period: "monthly" | "pass" }) {
  const router = useRouter();
  const v = useDC(CheckoutLogic, props);
  const [agreed, setAgreed] = useState(false);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);

  async function pay() {
    if (paying) return;
    setPaying(true);
    setPayError(null);
    const period = v.monthly ? "monthly" : "pass";
    const currency = v.usd ? "USD" : v.inr ? "INR" : "GBP";
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "pro", period, currency }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        router.push(`/login?callbackUrl=${encodeURIComponent(`/checkout?period=${period}`)}`);
        return;
      }
      if (!res.ok || !data.url) throw new Error(data.error ?? "We couldn't start the payment. Please try again.");
      window.location.href = data.url;
    } catch (err) {
      setPayError(err instanceof Error ? err.message : "We couldn't start the payment. Please try again.");
      setPaying(false);
    }
  }

  return (
    <CheckoutView
      v={{
        ...v,
        agreed,
        toggleAgreed: () => setAgreed((a) => !a),
        canPay: agreed,
        pay,
        paying,
        payError,
      }}
    />
  );
}
