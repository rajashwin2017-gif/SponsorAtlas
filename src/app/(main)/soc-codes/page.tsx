import type { Metadata } from "next";
import { Suspense } from "react";
import { SocCodesPage } from "@/components/design/pages/soc";

export const metadata: Metadata = {
  title: "UK SOC codes – job occupation codes",
  description:
    "Find the UK occupation (SOC) code for your job, with official Skilled Worker going rates and Immigration Salary List status from GOV.UK.",
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <SocCodesPage />
    </Suspense>
  );
}
