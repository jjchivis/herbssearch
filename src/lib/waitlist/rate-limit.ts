import { prisma } from "@/lib/prisma";
import { hashKey } from "./tokens";

// Fixed-window rate limits stored in Postgres, so they hold across every
// server instance (an in-memory counter wouldn't on Vercel). One atomic
// statement per check: it starts a new window or adds one to the current one.

export type Limit = { name: string; max: number; windowSeconds: number };

export const LIMITS = {
  signup: { name: "signup", max: 5, windowSeconds: 10 * 60 },
  survey: { name: "survey", max: 5, windowSeconds: 60 * 60 },
  surveyStart: { name: "survey-start", max: 20, windowSeconds: 60 * 60 },
  emailAction: { name: "email-action", max: 20, windowSeconds: 10 * 60 },
  newsletterTest: { name: "newsletter-test", max: 10, windowSeconds: 10 * 60 },
  adminSignIn: { name: "admin-sign-in", max: 5, windowSeconds: 15 * 60 },
} satisfies Record<string, Limit>;

/** True when this visitor is still within the limit (and counts this attempt). */
export async function withinLimit(limit: Limit, visitor: string): Promise<boolean> {
  const key = hashKey(`${limit.name}\n${visitor}`);
  const rows = await prisma.$queryRaw<{ count: number }[]>`
    INSERT INTO "FormRateLimit" ("key", "count", "resetAt")
    VALUES (${key}, 1, now() + make_interval(secs => ${limit.windowSeconds}))
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE WHEN "FormRateLimit"."resetAt" <= now() THEN 1 ELSE "FormRateLimit"."count" + 1 END,
      "resetAt" = CASE WHEN "FormRateLimit"."resetAt" <= now() THEN EXCLUDED."resetAt" ELSE "FormRateLimit"."resetAt" END
    RETURNING "count"`;

  // Now and then, clear out windows that ended more than a day ago.
  if (Math.random() < 0.02) {
    await prisma.formRateLimit.deleteMany({ where: { resetAt: { lt: new Date(Date.now() - 86_400_000) } } });
  }

  return (rows[0]?.count ?? 1) <= limit.max;
}

/** The visitor's IP as Vercel reports it. Only ever used hashed. */
export function visitorIp(headers: Headers): string {
  return (
    headers.get("x-real-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}
