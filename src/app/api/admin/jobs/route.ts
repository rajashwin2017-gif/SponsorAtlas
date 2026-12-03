import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { handleApiError, ApiError } from "@/lib/api-error";
import { logAudit } from "@/lib/audit";
import { jobInput, closesLabelFor } from "@/lib/jobs/admin-schema";
import { importCuratedJobs } from "@/lib/jobs/store";
import { revalidateBoard } from "@/lib/jobs/revalidate";

export async function GET() {
  try {
    await requireAdmin();
    const jobs = await prisma.listedJob.findMany({ orderBy: [{ active: "desc" }, { reviewedAt: "desc" }] });
    return NextResponse.json({ jobs });
  } catch (err) {
    return handleApiError(err);
  }
}

// POST { ...job } creates one advert. POST ?import=curated copies the design's curated adverts in.
export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (req.nextUrl.searchParams.get("import") === "curated") {
      const added = await importCuratedJobs();
      await logAudit(admin.id, "jobs.import", "ListedJob", "curated", { added });
      revalidateBoard();
      return NextResponse.json({ added });
    }
    const parsed = jobInput.safeParse(await req.json().catch(() => null));
    if (!parsed.success) throw new ApiError(parsed.error.issues[0]?.message ?? "Invalid job", 400);
    const d = parsed.data;
    const job = await prisma.listedJob.create({
      data: { ...d, closesLabel: closesLabelFor(d.closesAt), reviewedAt: new Date() },
    });
    await logAudit(admin.id, "jobs.create", "ListedJob", job.id, { title: job.title, employer: job.employer });
    revalidateBoard();
    return NextResponse.json({ job }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
