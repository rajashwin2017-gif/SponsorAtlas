import type { Metadata } from "next";
import { JobsPage } from "@/components/design/pages/jobs";
import { getBoardJobs } from "@/lib/jobs/store";

export const metadata: Metadata = {
  title: "Find jobs abroad",
  description:
    "Live jobs abroad where the advert offers sponsorship or visa support. Each listing links to the employer's original advert, with its source and closing date.",
};

export const revalidate = 3600;

export default async function Page() {
  const board = await getBoardJobs();
  return <JobsPage jobs={board.jobs} reviewedLine={board.reviewedLine} />;
}
