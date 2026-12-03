import type { Metadata } from "next";
import { CheckStartView } from "@/components/design/views/CheckStart";

export const metadata: Metadata = {
  title: "UK job and offer checks",
  description: "Review a job, offer or Certificate of Sponsorship for warning signs and request employer confirmation.",
};

export default function Page() {
  return <CheckStartView />;
}
