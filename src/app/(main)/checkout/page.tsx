import type { Metadata } from "next";
import { CheckoutPage } from "@/components/design/pages/billing";
import { getPriceProps } from "@/lib/price-props";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: { period?: string } }) {
  const period = searchParams.period === "pass" ? "pass" : "monthly";
  return <CheckoutPage {...await getPriceProps()} period={period} />;
}
