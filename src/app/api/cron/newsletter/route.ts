import { NextResponse } from "next/server";
import { sendDueIssues } from "@/lib/waitlist/newsletter";

// Called by Vercel's timer (vercel.json). It can only send issues that the
// owner has approved and whose date has come, and never twice to one person,
// so an uninvited visit can't do anything the timer wouldn't.

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new NextResponse("Not allowed", { status: 401 });
  }
  try {
    const results = await sendDueIssues();
    if (results.length) console.log("[newsletter] timer:", JSON.stringify(results));
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[newsletter] timer failed:", (error as Error).message);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
