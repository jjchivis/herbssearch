import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { adminEnabled, isAdmin } from "@/lib/waitlist/admin-auth";
import { csvResponse, toCsv } from "@/lib/waitlist/csv";
import { parseRange } from "@/lib/waitlist/range";

// GET /admin/marketplace/export/survey?from=YYYY-MM-DD&to=YYYY-MM-DD
// Administrators only. Answers only, with the subscriber id (not the email) so
// the file can be shared for analysis without contact details.

export async function GET(request: Request) {
  if (!adminEnabled()) notFound();
  if (!(await isAdmin())) return new Response("Sign in first", { status: 401 });

  const params = Object.fromEntries(new URL(request.url).searchParams);
  const { range, fromDay, toDay } = parseRange(params);
  const rows = await prisma.surveyResponse.findMany({
    where: { createdAt: { gte: range.from, lt: range.to } },
    orderBy: { createdAt: "asc" },
  });

  const list = (v: string[]) => v.join("; ");
  const csv = toCsv(
    [
      "response_id", "subscriber_id", "submitted_at", "product_categories", "product_other", "botanicals",
      "botanicals_other", "purchase_frequency", "priorities", "price_range", "channels", "channels_other", "source",
    ],
    rows.map((r) => [
      r.id, r.subscriberId, r.createdAt, list(r.productCategories), r.productOther, list(r.botanicals),
      r.botanicalsOther, r.purchaseFrequency, list(r.priorities), r.priceRange, list(r.channels), r.channelsOther, r.source,
    ]),
  );
  return csvResponse(`herbs-search-survey-${fromDay}-to-${toDay}.csv`, csv);
}
