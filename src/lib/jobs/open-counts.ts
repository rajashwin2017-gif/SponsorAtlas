import { getLiveJobs } from "@/lib/job-feed";

/**
 * Open-job counts per sponsor from the careers-page feed. Never blocks a page
 * for long: if the feed isn't ready within `waitMs`, returns an empty map.
 */
export async function openJobCounts(waitMs = 2500): Promise<Map<string, number>> {
  const timeout = new Promise<null>((r) => setTimeout(() => r(null), waitMs));
  const jobs = await Promise.race([getLiveJobs().catch(() => null), timeout]);
  const m = new Map<string, number>();
  for (const j of jobs ?? []) m.set(j.sponsorId, (m.get(j.sponsorId) ?? 0) + 1);
  return m;
}
