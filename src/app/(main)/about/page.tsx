import type { Metadata } from "next";
import { AboutView } from "@/components/design/views/About";

export const metadata: Metadata = {
  title: "About us",
  description: "The Sponsor Finder is the job-search and sponsor-research platform from TalentSponsor Global.",
};

export default function Page() {
  return <AboutView />;
}
