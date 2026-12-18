import { NextResponse } from "next/server";

// Small helpers shared by the public form endpoints. Responses never include
// email addresses or anything else stored about a subscriber.

const MAX_BODY_BYTES = 8_000;

export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return null;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return null;
    const body = JSON.parse(text);
    return body && typeof body === "object" && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}

export function fail(status: number, error: string) {
  return NextResponse.json({ ok: false, error }, { status, headers: { "Cache-Control": "no-store" } });
}

export function ok(extra: Record<string, unknown> = {}) {
  return NextResponse.json({ ok: true, ...extra }, { headers: { "Cache-Control": "no-store" } });
}

export const TOO_MANY = "Too many attempts from this connection. Please wait a few minutes and try again.";
export const SERVER_ERROR = "Something went wrong on our side. Please try again in a moment.";

export const SURVEY_COOKIE = "hs_survey";
