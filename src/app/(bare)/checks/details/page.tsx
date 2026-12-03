import type { Metadata } from "next";
import { CheckDetailsPage } from "@/components/design/pages/boards";
import { PreviewBanner } from "@/components/design/preview-banner";

export const metadata: Metadata = { title: "UK job and offer checks – Details and upload", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PreviewBanner>Preview · job and offer checks open soon · this page shows example details</PreviewBanner>
      <CheckDetailsPage />
    </>
  );
}
