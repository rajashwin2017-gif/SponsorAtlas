import { randomInt } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendStorySubmissionEmail } from "@/lib/email";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  role: z.string().trim().min(1, "Enter your new role").max(150),
  story: z.string().trim().min(20, "Tell us a little more about your story").max(5000),
  consent: z.literal(true, { message: "Please tick the box to agree to publication" }),
});

export async function POST(req: NextRequest) {
  const limited = rateLimit(`story:${getClientIp(req)}`, 5, 60 * 60 * 1000);
  if (!limited.success) {
    return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid submission" }, { status: 400 });
  }
  const reference = `TSF-S-${String(randomInt(0, 1_000_000)).padStart(6, "0")}`;
  try {
    await sendStorySubmissionEmail({ reference, ...parsed.data });
  } catch (err) {
    console.error("[story] failed to send", err);
    return NextResponse.json({ error: "We couldn't send your story. Please email our support team instead." }, { status: 502 });
  }
  return NextResponse.json({ reference });
}
