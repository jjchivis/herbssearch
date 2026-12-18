import { LIMITS, visitorIp, withinLimit } from "@/lib/waitlist/rate-limit";
import { signUp } from "@/lib/waitlist/subscribers";
import { surveyRef } from "@/lib/waitlist/tokens";
import {
  cleanFirstName,
  cleanSource,
  cleanTag,
  isValidEmail,
  looksAutomated,
  normalizeEmail,
  referrerHostOf,
} from "@/lib/waitlist/validation";
import { SERVER_ERROR, SURVEY_COOKIE, TOO_MANY, fail, ok, readJson } from "@/lib/waitlist/http";

// POST /api/subscribe — the marketplace waitlist form ({ kind: "waitlist" })
// and the newsletter form ({ kind: "newsletter" }). Always answers the same way
// for new and existing addresses.

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body) return fail(400, "Please fill in the form and try again.");

  const kind = body.kind === "newsletter" ? "newsletter" : body.kind === "waitlist" ? "waitlist" : null;
  if (!kind) return fail(400, "Please fill in the form and try again.");

  const email = normalizeEmail(body.email);
  if (!isValidEmail(email)) return fail(400, "Please enter a valid email address.");

  // Likely a bot: say it worked, store nothing.
  if (looksAutomated(body)) return ok();

  try {
    if (!(await withinLimit(LIMITS.signup, visitorIp(request.headers)))) return fail(429, TOO_MANY);

    const result = await signUp({
      email,
      firstName: kind === "waitlist" ? cleanFirstName(body.firstName) : null,
      source: cleanSource(body.source),
      wantsLaunch: kind === "waitlist",
      // The waitlist's marketing box is optional and unticked by default; the
      // newsletter form exists only to subscribe to marketing email.
      wantsMarketing: kind === "newsletter" || body.marketing === true,
      marketingConsentSource: kind === "newsletter" ? "newsletter-form" : body.marketing === true ? "waitlist-checkbox" : null,
      utmSource: cleanTag(body.utmSource),
      utmMedium: cleanTag(body.utmMedium),
      utmCampaign: cleanTag(body.utmCampaign),
      referrerHost: referrerHostOf(body.referrer),
    });

    const response = ok();
    // Lets the optional survey link back to a brand-new sign-up. Not set for an
    // address that was already on the list: anyone can type any address.
    if (kind === "waitlist" && result.isNew) {
      response.cookies.set(SURVEY_COOKIE, surveyRef(result.subscriberId), {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    }
    return response;
  } catch (error) {
    console.error("[subscribe] failed:", (error as Error).message);
    return fail(500, SERVER_ERROR);
  }
}
