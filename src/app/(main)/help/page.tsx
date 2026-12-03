import type { Metadata } from "next";
import { HelpView } from "@/components/design/views/Help";

export const metadata: Metadata = {
  title: "Help and FAQs",
  description: "Answers about searching jobs, sponsorship labels, job and offer checks, plans and billing, and your account.",
};

export default function Page() {
  return <HelpView />;
}
