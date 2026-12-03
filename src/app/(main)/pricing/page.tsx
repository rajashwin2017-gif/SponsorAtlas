import type { Metadata } from "next";
import { PricingPage } from "@/components/design/pages/billing";
import { getPriceProps } from "@/lib/price-props";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Searching jobs, country guides and job-offer checks are free. Pro adds research tools, monthly or as a 3-month pass, in £, US$ or ₹.",
};

export const revalidate = 3600;

export default async function Page() {
  return <PricingPage {...await getPriceProps()} />;
}
