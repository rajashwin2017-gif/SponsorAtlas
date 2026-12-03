"use client";

import { ReportScamView } from "@/components/design/views/ReportScam";
import { usePostForm } from "@/components/design/use-post-form";

export function ReportScamPage() {
  const form = usePostForm("/api/report", (fd) => ({
    type: fd.get("type"),
    link: fd.get("link") || undefined,
    details: fd.get("details"),
    paidOrSharedId: fd.get("paid") === "on",
    email: fd.get("email") || undefined,
  }));
  return <ReportScamView v={form} />;
}
