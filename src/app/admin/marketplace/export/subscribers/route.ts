import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { adminEnabled, isAdmin } from "@/lib/waitlist/admin-auth";
import { csvResponse, toCsv } from "@/lib/waitlist/csv";
import { parseRange } from "@/lib/waitlist/range";

// GET /admin/marketplace/export/subscribers?from=YYYY-MM-DD&to=YYYY-MM-DD
// Administrators only. Contains email addresses: keep the file private.

export async function GET(request: Request) {
  if (!adminEnabled()) notFound();
  if (!(await isAdmin())) return new Response("Sign in first", { status: 401 });

  const params = Object.fromEntries(new URL(request.url).searchParams);
  const { range, fromDay, toDay } = parseRange(params);
  const rows = await prisma.subscriber.findMany({
    where: { createdAt: { gte: range.from, lt: range.to } },
    orderBy: { createdAt: "asc" },
  });

  const csv = toCsv(
    [
      "subscriber_id", "email", "first_name", "registered_at", "source", "utm_source", "utm_medium", "utm_campaign",
      "referrer_host", "waitlist_joined_at", "launch_notification", "marketing_consent", "marketing_consent_at",
      "marketing_consent_source", "marketing_consent_version", "email_verified_at", "status", "unsubscribed_at",
      "survey_completed_at",
    ],
    rows.map((s) => [
      s.id, s.email, s.firstName, s.createdAt, s.source, s.utmSource, s.utmMedium, s.utmCampaign, s.referrerHost,
      s.waitlistJoinedAt, s.launchNotify, s.marketingConsent, s.marketingConsentAt, s.marketingConsentSource,
      s.marketingConsentVersion, s.emailVerifiedAt,
      s.unsubscribedAt ? "unsubscribed" : s.emailVerifiedAt ? "confirmed" : "unconfirmed",
      s.unsubscribedAt, s.surveyCompletedAt,
    ]),
  );
  return csvResponse(`herbs-search-subscribers-${fromDay}-to-${toDay}.csv`, csv);
}
