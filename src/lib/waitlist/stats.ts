import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import {
  BOTANICALS,
  CHANNELS,
  PRICE_RANGES,
  PRIORITIES,
  PRODUCT_CATEGORIES,
  PURCHASE_FREQUENCIES,
  labelFor,
  type Choice,
} from "./options";

// Figures for the admin dashboard. Every number is a sign-up or a survey
// answer: there are no orders or revenue yet, and nothing here should be read
// as sales. Definitions are spelled out next to each figure on the dashboard
// and in docs/MARKETPLACE_WAITLIST.md.

export type Range = { from: Date; to: Date }; // to is exclusive
export type Grain = "day" | "week" | "month";

/** Rows for one ranked answer list. `share` is out of all survey respondents in range. */
export type Ranked = { value: string; label: string; count: number; share: number }[];

const CONFIRMED = { emailVerifiedAt: { not: null }, unsubscribedAt: null } as const;

export async function dashboardStats(range: Range, grain: Grain) {
  const inRange = { gte: range.from, lt: range.to };

  const [
    waitlistAllTime,
    waitlistConfirmed,
    waitlistUnconfirmed,
    newsletterConfirmed,
    newsletterUnconfirmed,
    confirmedAny,
    unsubscribed,
    waitlistInRange,
    waitlistInRangeConfirmed,
    newsletterOnlyInRange,
    waitlistInRangeWithSurvey,
    responses,
    starts,
    startsCompleted,
  ] = await Promise.all([
    prisma.subscriber.count({ where: { waitlistJoinedAt: { not: null } } }),
    prisma.subscriber.count({ where: { launchNotify: true, ...CONFIRMED } }),
    prisma.subscriber.count({ where: { launchNotify: true, emailVerifiedAt: null } }),
    prisma.subscriber.count({ where: { marketingConsent: true, ...CONFIRMED } }),
    prisma.subscriber.count({ where: { marketingConsent: true, emailVerifiedAt: null } }),
    prisma.subscriber.count({ where: CONFIRMED }),
    prisma.subscriber.count({ where: { unsubscribedAt: { not: null } } }),
    prisma.subscriber.count({ where: { waitlistJoinedAt: inRange } }),
    prisma.subscriber.count({ where: { waitlistJoinedAt: inRange, emailVerifiedAt: { not: null } } }),
    prisma.subscriber.count({ where: { createdAt: inRange, waitlistJoinedAt: null } }),
    prisma.subscriber.count({ where: { waitlistJoinedAt: inRange, surveyCompletedAt: { not: null } } }),
    prisma.surveyResponse.count({ where: { createdAt: inRange } }),
    prisma.surveyStart.count({ where: { createdAt: inRange } }),
    prisma.surveyStart.count({ where: { createdAt: inRange, completedAt: { not: null } } }),
  ]);

  const [series, growth, sources, utm, referrers, answers] = await Promise.all([
    signupsOverTime(range, grain),
    cumulativeWaitlist(range),
    groupCount("source", range),
    groupCount("utmSource", range),
    groupCount("referrerHost", range),
    surveyBreakdown(range, responses),
  ]);

  return {
    totals: {
      waitlistAllTime,
      waitlistConfirmed,
      waitlistUnconfirmed,
      newsletterConfirmed,
      newsletterUnconfirmed,
      confirmedAny,
      unsubscribed,
    },
    period: {
      waitlist: waitlistInRange,
      waitlistConfirmed: waitlistInRangeConfirmed,
      newsletterOnly: newsletterOnlyInRange,
      responses,
      starts,
      startsCompleted,
      // Share of people who joined the waitlist in the range and later answered the survey.
      participationRate: waitlistInRange ? waitlistInRangeWithSurvey / waitlistInRange : null,
      // Share of survey openings (first answer given) that were submitted.
      completionRate: starts ? startsCompleted / starts : null,
      // Share of waitlist sign-ups in the range whose address is confirmed.
      confirmationRate: waitlistInRange ? waitlistInRangeConfirmed / waitlistInRange : null,
    },
    series,
    growth,
    acquisition: { sources, utm, referrers },
    answers,
  };
}

/** New sign-ups per day/week/month, split into waitlist and newsletter-only. */
async function signupsOverTime(range: Range, grain: Grain) {
  const unit = Prisma.raw(`'${grain}'`); // grain is one of three fixed words
  const rows = await prisma.$queryRaw<{ bucket: Date; waitlist: bigint; newsletter: bigint }[]>`
    WITH buckets AS (
      SELECT generate_series(date_trunc(${unit}, ${range.from}::timestamp), date_trunc(${unit}, ${range.to}::timestamp - interval '1 second'), ('1 ' || ${grain})::interval) AS bucket
    )
    SELECT b.bucket,
      COUNT(s.id) FILTER (WHERE s."waitlistJoinedAt" IS NOT NULL) AS waitlist,
      COUNT(s.id) FILTER (WHERE s."waitlistJoinedAt" IS NULL) AS newsletter
    FROM buckets b
    LEFT JOIN "Subscriber" s
      ON date_trunc(${unit}, s."createdAt") = b.bucket
      AND s."createdAt" >= ${range.from} AND s."createdAt" < ${range.to}
    GROUP BY b.bucket ORDER BY b.bucket`;
  return rows.map((r) => ({ bucket: r.bucket, waitlist: Number(r.waitlist), newsletter: Number(r.newsletter) }));
}

/** Running total of waitlist sign-ups, by day, for the growth chart. */
async function cumulativeWaitlist(range: Range) {
  const rows = await prisma.$queryRaw<{ day: Date; total: bigint }[]>`
    WITH days AS (
      SELECT generate_series(date_trunc('day', ${range.from}::timestamp), date_trunc('day', ${range.to}::timestamp - interval '1 second'), interval '1 day') AS day
    )
    SELECT d.day,
      (SELECT COUNT(*) FROM "Subscriber" s WHERE s."waitlistJoinedAt" < d.day + interval '1 day') AS total
    FROM days d ORDER BY d.day`;
  return rows.map((r) => ({ day: r.day, total: Number(r.total) }));
}

async function groupCount(field: "source" | "utmSource" | "referrerHost", range: Range) {
  const rows = await prisma.subscriber.groupBy({
    by: [field],
    where: { createdAt: { gte: range.from, lt: range.to } },
    _count: { _all: true },
    orderBy: { _count: { id: "desc" } },
    take: 12,
  });
  return rows.map((r) => ({ value: (r[field] as string | null) ?? "(none)", count: r._count._all }));
}

async function arrayCounts(column: "productCategories" | "botanicals" | "priorities" | "channels", range: Range) {
  const col = Prisma.raw(`"${column}"`); // column is one of four fixed names
  return prisma.$queryRaw<{ value: string; count: bigint }[]>`
    SELECT v AS value, COUNT(*) AS count
    FROM "SurveyResponse", unnest(${col}) AS v
    WHERE "createdAt" >= ${range.from} AND "createdAt" < ${range.to}
    GROUP BY v`;
}

async function singleCounts(column: "purchaseFrequency" | "priceRange", range: Range) {
  const rows = await prisma.surveyResponse.groupBy({
    by: [column],
    where: { createdAt: { gte: range.from, lt: range.to }, [column]: { not: null } },
    _count: { _all: true },
  });
  return rows.map((r) => ({ value: r[column] as string, count: BigInt(r._count._all) }));
}

function rank(rows: { value: string; count: bigint }[], choices: Choice[], respondents: number, keepOrder = false): Ranked {
  const counts = new Map(rows.map((r) => [r.value, Number(r.count)]));
  const ranked = choices.map((c) => {
    const count = counts.get(c.value) ?? 0;
    return { value: c.value, label: labelFor(choices, c.value), count, share: respondents ? count / respondents : 0 };
  });
  return keepOrder ? ranked : ranked.sort((a, b) => b.count - a.count);
}

async function surveyBreakdown(range: Range, respondents: number) {
  const [categories, botanicals, priorities, channels, frequency, price] = await Promise.all([
    arrayCounts("productCategories", range),
    arrayCounts("botanicals", range),
    arrayCounts("priorities", range),
    arrayCounts("channels", range),
    singleCounts("purchaseFrequency", range),
    singleCounts("priceRange", range),
  ]);
  return {
    categories: rank(categories, PRODUCT_CATEGORIES, respondents),
    botanicals: rank(botanicals, BOTANICALS, respondents),
    priorities: rank(priorities, PRIORITIES, respondents),
    channels: rank(channels, CHANNELS, respondents),
    // Ordered scales keep their natural order.
    frequency: rank(frequency, PURCHASE_FREQUENCIES, respondents, true),
    price: rank(price, PRICE_RANGES, respondents, true),
  };
}

/** The most common write-in answers, for reading what "Other" means. */
export async function writeIns(range: Range) {
  return prisma.surveyResponse.findMany({
    where: {
      createdAt: { gte: range.from, lt: range.to },
      OR: [{ productOther: { not: null } }, { botanicalsOther: { not: null } }, { channelsOther: { not: null } }],
    },
    select: { createdAt: true, productOther: true, botanicalsOther: true, channelsOther: true },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
}
