import type { Metadata } from "next";
import { DashboardPage } from "@/components/design/pages/dashboard";

export const metadata: Metadata = {
  title: "My account",
  description: "Your applications, job alerts, checks and plan.",
  robots: { index: false },
};

export default function Page() {
  return <DashboardPage />;
}
