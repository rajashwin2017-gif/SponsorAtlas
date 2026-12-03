import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { handleApiError, ApiError } from "@/lib/api-error";

const schema = z.object({
  keywords: z.string().trim().min(1, "Enter a job title or keyword").max(200),
  place: z.string().trim().max(200).optional(),
  frequency: z.enum(["daily", "weekly"]).default("weekly"),
});

export async function GET() {
  try {
    const user = await requireUser();
    const alerts = await prisma.jobAlert.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
    return NextResponse.json({ alerts });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireUser();
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) throw new ApiError(parsed.error.issues[0]?.message ?? "Invalid alert", 400);
    const count = await prisma.jobAlert.count({ where: { userId: user.id } });
    if (count >= 10) throw new ApiError("You can have up to 10 job alerts.", 400);
    const alert = await prisma.jobAlert.create({
      data: { userId: user.id, keywords: parsed.data.keywords, place: parsed.data.place || null, frequency: parsed.data.frequency },
    });
    return NextResponse.json({ alert });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = await requireUser();
    const id = req.nextUrl.searchParams.get("id") ?? "";
    await prisma.jobAlert.deleteMany({ where: { id, userId: user.id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
