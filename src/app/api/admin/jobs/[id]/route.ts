import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { handleApiError, ApiError } from "@/lib/api-error";
import { logAudit } from "@/lib/audit";
import { jobInput, closesLabelFor } from "@/lib/jobs/admin-schema";
import { revalidateBoard } from "@/lib/jobs/revalidate";

// PATCH { action: "review" } stamps today's review date.
// PATCH { action: "hide" | "show" } toggles whether it appears on the board.
// PATCH { ...job } saves an edit (and counts as a review).
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const admin = await requireAdmin();
    const body = await req.json().catch(() => null);
    const action = body?.action as string | undefined;
    let data: Record<string, unknown>;
    if (action === "review") data = { reviewedAt: new Date() };
    else if (action === "hide") data = { active: false };
    else if (action === "show") data = { active: true };
    else {
      const parsed = jobInput.safeParse(body);
      if (!parsed.success) throw new ApiError(parsed.error.issues[0]?.message ?? "Invalid job", 400);
      data = { ...parsed.data, closesLabel: closesLabelFor(parsed.data.closesAt), reviewedAt: new Date() };
    }
    const job = await prisma.listedJob.update({ where: { id: params.id }, data }).catch(() => null);
    if (!job) throw new ApiError("Job not found", 404);
    await logAudit(admin.id, `jobs.${action ?? "update"}`, "ListedJob", job.id, { title: job.title });
    revalidateBoard();
    return NextResponse.json({ job });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const admin = await requireAdmin();
    const job = await prisma.listedJob.delete({ where: { id: params.id } }).catch(() => null);
    if (!job) throw new ApiError("Job not found", 404);
    await logAudit(admin.id, "jobs.delete", "ListedJob", job.id, { title: job.title });
    revalidateBoard();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
