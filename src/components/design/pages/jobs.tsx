"use client";

import { useDC } from "@/components/design/dc-runtime";
import { JobsSearchLogic } from "@/components/design/logic/JobsSearch";
import { JobsSearchView } from "@/components/design/views/JobsSearch";
import { useApplyTracking } from "@/components/design/use-apply-tracking";

export function JobsPage({ jobs, reviewedLine }: { jobs: any[]; reviewedLine: string }) {
  const v = useDC(JobsSearchLogic, { jobs });
  const track = useApplyTracking();
  return <JobsSearchView v={{ ...v, jobs: track(v.jobs), reviewedLine }} />;
}
