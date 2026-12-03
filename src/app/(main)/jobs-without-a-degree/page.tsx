import type { Metadata } from "next";
import { NoDegreePage } from "@/components/design/pages/boards";

export const metadata: Metadata = {
  title: "Jobs abroad without a degree",
  description: "Real visa routes for jobs that don't need a degree, with the limits you should know before you apply.",
};

export default function Page() {
  return <NoDegreePage />;
}
