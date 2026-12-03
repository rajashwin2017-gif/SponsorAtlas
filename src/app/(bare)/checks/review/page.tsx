import type { Metadata } from "next";
import { CheckReviewView } from "@/components/design/views/CheckReview";
import { PreviewBanner } from "@/components/design/preview-banner";

export const metadata: Metadata = { title: "UK job and offer checks – Confirm details", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PreviewBanner>Preview · job and offer checks open soon · this page shows example details</PreviewBanner>
      <CheckReviewView />
    </>
  );
}
