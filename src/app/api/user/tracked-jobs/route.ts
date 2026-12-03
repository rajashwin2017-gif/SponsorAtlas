import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { handleApiError, ApiError } from "@/lib/api-error";

const STAGES = ["saved", "applied", "interview", "offer", "closed"] as const;

const createSchema = z.object({
  jobKey: z.string().trim().min(1).max(500),
  title: z.string().trim().min(1).max(300),
  employer: z.string().trim().max(300).default(""),
  place: z.string().trim().max(300).default(""),
  url: z.string().trim().max(2000).optional(),
  applyClicked: z.boolean().default(false),
});

const updateSchema = z.object({
  id: z.string().uuid(),
  stage: z.enum(STAGES).optional(),
  dismissPrompt: z.boolean().optional(),
});

export async function GET() {
  try {
    const user = await requireUser();
    const jobs = await prisma.trackedJob.findMany({ where: { userId: user.id }, orderBy: { updatedAt: "desc" } });
    return NextResponse.json({ jobs });
  } catch (err) {
    return handleApiError(err);
  }
}

// Save a job, or record that the user clicked Apply on it.
export async function POST(req: NextRequest) {
  try {
    const user = await requireUser();
    const parsed = createSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) throw new ApiError("Invalid job", 400);
    const d = parsed.data;
    const job = await prisma.trackedJob.upsert({
      where: { userId_jobKey: { userId: user.id, jobKey: d.jobKey } },
      create: {
        userId: user.id,
        jobKey: d.jobKey,
        title: d.title,
        employer: d.employer,
        place: d.place,
        url: d.url,
        applyClickedAt: d.applyClicked ? new Date() : null,
      },
      update: d.applyClicked ? { applyClickedAt: new Date() } : {},
    });
    return NextResponse.json({ job });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await requireUser();
    const parsed = updateSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) throw new ApiError("Invalid update", 400);
    const { id, stage, dismissPrompt } = parsed.data;
    const res = await prisma.trackedJob.updateMany({
      where: { id, userId: user.id },
      data: { ...(stage ? { stage } : {}), ...(dismissPrompt ? { applyClickedAt: null } : {}) },
    });
    if (res.count === 0) throw new ApiError("Not found", 404);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = await requireUser();
    const id = req.nextUrl.searchParams.get("id") ?? "";
    await prisma.trackedJob.deleteMany({ where: { id, userId: user.id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
