import { randomInt } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendScamReportEmail } from "@/lib/email";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { REPORT_TYPES } from "@/lib/report";


const reportSchema = z.object({
  type: z.enum(REPORT_TYPES),
  link: z
    .string()
    .trim()
    .max(2000)
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine((v) => !v || /^https?:\/\//i.test(v), "Links must start with http:// or https://"),
  details: z.string().trim().min(10, "Tell us a little more about what happened").max(5000),
  paidOrSharedId: z.boolean().default(false),
  email: z
    .string()
    .trim()
    .max(255)
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine((v) => !v || z.string().email().safeParse(v).success, "Enter a valid email address"),
});

export async function POST(req: NextRequest) {
  const limited = rateLimit(`report:${getClientIp(req)}`, 5, 60 * 60 * 1000);
  if (!limited.success) {
    return NextResponse.json({ error: "Too many reports. Please try again later." }, { status: 429 });
  }

  const parsed = reportSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid report" },
      { status: 400 }
    );
  }

  const reference = `TSF-R-${String(randomInt(0, 1_000_000)).padStart(6, "0")}`;
  try {
    await sendScamReportEmail({
      reference,
      type: parsed.data.type,
      link: parsed.data.link,
      details: parsed.data.details,
      paidOrSharedId: parsed.data.paidOrSharedId,
      replyTo: parsed.data.email,
    });
  } catch (err) {
    console.error("[report] failed to send", err);
    return NextResponse.json(
      { error: "We couldn't send your report. Please email our support team instead." },
      { status: 502 }
    );
  }

  return NextResponse.json({ reference });
}
