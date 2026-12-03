import type { Metadata } from "next";
import { HomePage } from "@/components/design/pages/home";
import { getPriceProps } from "@/lib/price-props";
import { getBoardJobs } from "@/lib/jobs/store";

export const metadata: Metadata = {
  title: { absolute: "The Sponsor Finder – Find your next job abroad" },
  description:
    "Explore international vacancies, check the employer's stated visa support and follow the original application link. 24 countries, official visa rules, free scam checks.",
};

export const revalidate = 3600;

export default async function Page() {
  const [prices, board] = await Promise.all([getPriceProps(), getBoardJobs()]);
  const jobCountries = Array.from(new Set(board.jobs.map((x) => x[0] as string)));
  return <HomePage {...prices} jobs={board.jobs} reviewedLine={board.reviewedLine} jobCountries={jobCountries} />;
}
