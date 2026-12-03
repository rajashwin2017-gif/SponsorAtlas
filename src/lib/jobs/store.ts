// Job board data source. Reads the admin-managed `listed_jobs` table; falls
// back to the design's curated adverts if the table doesn't exist yet or has
// never been filled, so the board is never empty after a fresh deploy.

import type { ListedJob } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { CURATED_JOBS } from "@/lib/jobs/curated";

const fmt = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/London" });
const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Converts a row into the tuple format the homepage and jobs-search logic expect. */
export function toTuple(j: ListedJob): any[] {
  const reviewed = fmt(j.reviewedAt);
  return [
    j.countryCode,
    j.title,
    j.employer,
    j.place,
    j.routeLabel,
    j.pay,
    j.requirements,
    j.source,
    j.closesLabel,
    j.closesAt ? iso(j.closesAt) : "",
    j.label,
    j.noteHead,
    j.note,
    j.applyUrl,
    j.publishedLabel,
    {
      cat: j.category || undefined,
      overseas: j.overseas || undefined,
      wording: j.wording || undefined,
      inUK: j.inUkNote || undefined,
      reviewed,
      checked: reviewed,
    },
  ];
}

type Board = { jobs: any[]; reviewedLine: string; source: "db" | "curated" };

function reviewedLine(dates: Date[]): string {
  if (!dates.length) return "Live listings (date shown on each job).";
  const sorted = [...dates].sort((a, b) => a.getTime() - b.getTime());
  const a = fmt(sorted[0]);
  const b = fmt(sorted[sorted.length - 1]);
  return a === b ? `Live listings, last reviewed ${b} (date shown on each job).` : `Live listings, last reviewed ${a} – ${b} (date shown on each job).`;
}

/** Open jobs for the public board (closed and hidden adverts excluded). */
export async function getBoardJobs(): Promise<Board> {
  try {
    const total = await prisma.listedJob.count();
    if (total > 0) {
      const now = new Date();
      const rows = await prisma.listedJob.findMany({
        where: { active: true, OR: [{ closesAt: null }, { closesAt: { gte: new Date(iso(now)) } }] },
        orderBy: [{ reviewedAt: "desc" }, { createdAt: "desc" }],
      });
      return { jobs: rows.map(toTuple), reviewedLine: reviewedLine(rows.map((r) => r.reviewedAt)), source: "db" };
    }
  } catch {
    // Table not created yet (prisma db push not run) — use the curated list.
  }
  const today = new Date().toISOString().slice(0, 10);
  return {
    jobs: CURATED_JOBS.filter((x) => !x[9] || x[9] >= today),
    reviewedLine: "Live listings, last reviewed 9–10 Nov 2026 (date shown on each job).",
    source: "curated",
  };
}

export async function getJobCountries(): Promise<string[]> {
  const { jobs } = await getBoardJobs();
  return Array.from(new Set(jobs.map((x) => x[0] as string)));
}

/** Parses "30 Nov 2026" / "2026-11-30" closing labels from the curated list. */
function closesFromTuple(x: any[]): Date | null {
  if (x[9]) return new Date(`${x[9]}T23:59:59Z`);
  return null;
}

/** One-off import of the design's curated adverts into the table. Returns how many were added. */
export async function importCuratedJobs(): Promise<number> {
  const existing = await prisma.listedJob.findMany({ select: { applyUrl: true, title: true, employer: true } });
  const seen = new Set(existing.map((e) => e.applyUrl || `${e.title}|${e.employer}`));
  const reviewed = new Date("2026-11-10T12:00:00Z");
  const data = CURATED_JOBS.filter((x) => !seen.has(x[13] || `${x[1]}|${x[2]}`)).map((x) => ({
    countryCode: String(x[0]),
    title: String(x[1]),
    employer: String(x[2]),
    place: String(x[3]),
    routeLabel: String(x[4]),
    pay: String(x[5]),
    requirements: String(x[6]),
    source: String(x[7]),
    closesLabel: String(x[8]),
    closesAt: closesFromTuple(x),
    label: String(x[10] || "s"),
    noteHead: String(x[11] || "Visa:"),
    note: String(x[12] || ""),
    applyUrl: String(x[13] || ""),
    publishedLabel: String(x[14] || ""),
    reviewedAt: reviewed,
  }));
  if (data.length) await prisma.listedJob.createMany({ data });
  return data.length;
}
