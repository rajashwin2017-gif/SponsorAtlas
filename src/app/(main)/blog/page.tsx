import type { Metadata } from "next";
import { BlogPage } from "@/components/design/pages/boards";

export const metadata: Metadata = {
  title: "Blog – Guides to UK visa sponsorship",
  description: "Plain-English guides to UK visa sponsorship: spotting job scams, understanding CoS and finding sponsored roles.",
};

export default function Page() {
  return <BlogPage />;
}
