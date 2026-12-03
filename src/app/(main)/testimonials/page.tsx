import type { Metadata } from "next";
import { TestimonialsPage } from "@/components/design/pages/testimonials";

export const metadata: Metadata = {
  title: "Candidate stories",
  description: "Stories from candidates who used The Sponsor Finder in their search for work abroad.",
};

export default function Page() {
  return <TestimonialsPage />;
}
