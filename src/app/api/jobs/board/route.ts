import { NextResponse } from "next/server";
import { getBoardJobs } from "@/lib/jobs/store";

export const revalidate = 600;

// Open job-board adverts in the board's tuple format (used by My account for alert matches).
export async function GET() {
  const { jobs } = await getBoardJobs();
  return NextResponse.json({ jobs });
}
