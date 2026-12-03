import type { Metadata } from "next";
import { IndiaGuideView } from "@/components/design/views/IndiaGuide";

export const metadata: Metadata = {
  title: "Going abroad from India \u2013 stay safe",
  description: "How to apply for jobs abroad safely from India, check any agent in two minutes, and complete the official emigration steps.",
};

export default function Page() {
  return <IndiaGuideView />;
}
