import { cookies } from "next/headers";
import { LIMITS, visitorIp, withinLimit } from "@/lib/waitlist/rate-limit";
import { saveSurvey } from "@/lib/waitlist/subscribers";
import { subscriberIdFromSurveyRef } from "@/lib/waitlist/tokens";
import { looksAutomated, parseSurvey } from "@/lib/waitlist/validation";
import { SERVER_ERROR, SURVEY_COOKIE, TOO_MANY, fail, ok, readJson } from "@/lib/waitlist/http";

// POST /api/marketplace/survey — the optional consumer survey. Linked to a
// subscriber only through a signed reference (cookie set at sign-up, or the
// link in their welcome email); otherwise saved anonymously.

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body) return fail(400, "Please answer at least one question.");

  const parsed = parseSurvey(body);
  if (!parsed.ok) return fail(400, parsed.error);
  if (looksAutomated(body)) return ok();

  try {
    if (!(await withinLimit(LIMITS.survey, visitorIp(request.headers)))) return fail(429, TOO_MANY);

    const cookieRef = (await cookies()).get(SURVEY_COOKIE)?.value;
    const subscriberId = subscriberIdFromSurveyRef(body.ref) ?? subscriberIdFromSurveyRef(cookieRef);
    const startId = typeof body.startId === "string" && body.startId.length <= 40 ? body.startId : null;
    const source = typeof body.source === "string" && /^[\w-]{1,40}$/.test(body.source) ? body.source : null;

    await saveSurvey(parsed.answers, subscriberId, source, startId);
    return ok({ linked: !!subscriberId });
  } catch (error) {
    console.error("[survey] failed:", (error as Error).message);
    return fail(500, SERVER_ERROR);
  }
}
