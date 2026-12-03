import type { Metadata } from "next";
import { ReportScamPage } from "@/components/design/pages/report-scam";

export const metadata: Metadata = {
  title: "Report a job or scam",
  description:
    "Seen a fake job, or been asked to pay for one? Tell us. Genuine employers never charge you for a job or a Certificate of Sponsorship.",
};

export default function Page() {
  return <ReportScamPage />;
}
