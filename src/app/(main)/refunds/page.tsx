import type { Metadata } from "next";
import { LegalRefundsView } from "@/components/design/views/LegalRefunds";

export const metadata: Metadata = {
  title: "Refunds and cancellation",
  description: "How to cancel a plan, and when you get money back.",
};

export default function Page() {
  return <LegalRefundsView />;
}
