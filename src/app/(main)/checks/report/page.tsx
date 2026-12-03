import type { Metadata } from "next";
import { CheckReportPage } from "@/components/design/pages/boards";
import { PreviewBanner } from "@/components/design/preview-banner";

export const metadata: Metadata = { title: "UK job and offer checks – Example report", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PreviewBanner>Example report · fictional employer and case · shows what a finished check looks like</PreviewBanner>
      <CheckReportPage />
    </>
  );
}
