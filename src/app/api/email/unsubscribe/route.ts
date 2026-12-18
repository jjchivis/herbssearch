import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkPreferencesToken } from "@/lib/waitlist/tokens";
import { unsubscribeAll } from "@/lib/waitlist/subscribers";
import { LIMITS, visitorIp, withinLimit } from "@/lib/waitlist/rate-limit";

// One-click unsubscribe (RFC 8058), used by the "Unsubscribe" button that
// Gmail, Yahoo and others show next to our emails. POST unsubscribes at once;
// GET (someone opening the link) goes to the preferences page instead, so a
// link scanner can't unsubscribe people by visiting it.

function params(request: Request) {
  const url = new URL(request.url);
  return { s: url.searchParams.get("s") ?? "", t: url.searchParams.get("t") ?? "" };
}

export async function POST(request: Request) {
  const { s, t } = params(request);
  if (!s || !t || !checkPreferencesToken(s, t)) return new NextResponse("Invalid link", { status: 400 });
  if (!(await withinLimit(LIMITS.emailAction, visitorIp(request.headers)))) {
    return new NextResponse("Too many requests", { status: 429 });
  }
  const exists = await prisma.subscriber.findUnique({ where: { id: s }, select: { id: true } });
  if (exists) await unsubscribeAll(s);
  return new NextResponse("You have been unsubscribed.", { status: 200 });
}

export async function GET(request: Request) {
  const { s, t } = params(request);
  const target = new URL("/email/preferences", request.url);
  target.searchParams.set("s", s);
  target.searchParams.set("t", t);
  return NextResponse.redirect(target, 303);
}
