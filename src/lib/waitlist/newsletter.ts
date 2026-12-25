import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { NEWSLETTER_ISSUES, isDue, type NewsletterIssue } from "@/content/newsletters";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site-url";
import { EmailRejectedError, preferencesUrl, sendEmail, unsubscribeHeaders, type Message } from "./email";
import { personalise, toPlainText } from "./newsletter-html";

// Sends a newsletter issue to the people who asked for it, on or after its
// sendAt date and only once the owner has approved it. Every send is
// written down first (NewsletterDelivery, one row per person per issue), so
// pressing the button twice or a failure halfway can't email anyone twice.

/** The only people a newsletter may go to. */
export const NEWSLETTER_AUDIENCE = {
  marketingConsent: true,
  emailVerifiedAt: { not: null },
  unsubscribedAt: null,
};

/** How many people one press of the button covers, so it finishes in time. */
const BATCH = 40;
/** Pause between emails, to stay inside Resend's requests-per-second limit. */
const PAUSE_MS = 600;
// A send with no clear answer is only repeated while Resend still remembers
// its idempotency key (24 hours), so a repeat can't become a second email.
const RETRY_AFTER_MS = 10 * 60_000;
const RETRY_BEFORE_MS = 23 * 3_600_000;

/**
 * "live" on the real site, "practice" on the local practice database (emails
 * are printed, not sent), otherwise "off". Vercel previews and a plain local
 * copy use the live database without being able to send, so there it would
 * record emails that never went out.
 */
export function newsletterMode(): "live" | "practice" | "off" {
  if (process.env.VERCEL_ENV === "production") {
    return process.env.RESEND_API_KEY && process.env.EMAIL_FROM ? "live" : "off";
  }
  if (!process.env.VERCEL && process.env.NEWSLETTER_PRACTICE === "1" && !process.env.RESEND_API_KEY) return "practice";
  return "off";
}

export function issueSource(issue: NewsletterIssue): Promise<string> {
  return readFile(path.join(process.cwd(), "src/content/newsletters", `${issue.slug}.html`), "utf8");
}

function issueEmail(issue: NewsletterIssue, source: string, to: { id: string; email: string }): Message {
  const html = personalise(source, preferencesUrl(to.id));
  return { to: to.email, subject: issue.subject, html, text: toPlainText(html), headers: unsubscribeHeaders(to.id) };
}

/** Identifies exactly what was approved: the email and its subject line. */
function contentHash(issue: NewsletterIssue, source: string) {
  return createHash("sha256").update(`${issue.subject}\n${source}`).digest("base64url");
}

/** "changed" means it was approved, but the newsletter has been edited since. */
export async function approvalState(issue: NewsletterIssue): Promise<"none" | "approved" | "changed"> {
  const approval = await prisma.newsletterApproval.findUnique({ where: { issue: issue.slug } });
  if (!approval) return "none";
  return approval.contentHash === contentHash(issue, await issueSource(issue)) ? "approved" : "changed";
}

export async function approveIssue(issue: NewsletterIssue) {
  if (newsletterMode() === "off") throw new Error("Newsletters can't be approved from this copy of the site.");
  const source = await issueSource(issue);
  personalise(source, SITE_URL); // Stops here if the file isn't ready.
  const data = { contentHash: contentHash(issue, source), approvedAt: new Date() };
  await prisma.newsletterApproval.upsert({ where: { issue: issue.slug }, create: { issue: issue.slug, ...data }, update: data });
}

export async function cancelApproval(issue: NewsletterIssue) {
  if (newsletterMode() === "off") throw new Error("Approvals can't be changed from this copy of the site.");
  await prisma.newsletterApproval.deleteMany({ where: { issue: issue.slug } });
}

function claimable(now: number) {
  return {
    OR: [
      { status: "FAILED" },
      { status: "SENDING", claimedAt: { lt: new Date(now - RETRY_AFTER_MS), gt: new Date(now - RETRY_BEFORE_MS) } },
    ],
  };
}

function stillToSend(issue: NewsletterIssue, now: number) {
  return {
    ...NEWSLETTER_AUDIENCE,
    OR: [
      { newsletterDeliveries: { none: { issue: issue.slug } } },
      { newsletterDeliveries: { some: { issue: issue.slug, ...claimable(now) } } },
    ],
  };
}

export async function issueCounts(issue: NewsletterIssue) {
  const [subscribers, sent, unclear, waiting, last] = await Promise.all([
    prisma.subscriber.count({ where: NEWSLETTER_AUDIENCE }),
    prisma.newsletterDelivery.count({ where: { issue: issue.slug, status: "SENT" } }),
    prisma.newsletterDelivery.count({ where: { issue: issue.slug, status: "SENDING" } }),
    prisma.subscriber.count({ where: stillToSend(issue, Date.now()) }),
    prisma.newsletterDelivery.findFirst({ where: { issue: issue.slug, status: "SENT" }, orderBy: { sentAt: "desc" }, select: { sentAt: true } }),
  ]);
  return { subscribers, sent, unclear, waiting, lastSentAt: last?.sentAt ?? null };
}

/** Reserves one person for this run. False when they already have it or another run is sending it. */
async function claim(issue: string, subscriberId: string): Promise<boolean> {
  const created = await prisma.newsletterDelivery.createMany({
    data: [{ issue, subscriberId, status: "SENDING", claimedAt: new Date() }],
    skipDuplicates: true,
  });
  if (created.count === 1) return true;
  const again = await prisma.newsletterDelivery.updateMany({
    where: { issue, subscriberId, ...claimable(Date.now()) },
    data: { status: "SENDING", claimedAt: new Date() },
  });
  return again.count === 1;
}

type Options = { send?: (message: Message) => Promise<void>; pauseMs?: number; now?: Date };

export async function sendIssue(issue: NewsletterIssue, { send = sendEmail, pauseMs = PAUSE_MS, now = new Date() }: Options = {}) {
  if (newsletterMode() === "off") throw new Error("Newsletters can't be sent from this copy of the site.");
  if (!isDue(issue, now)) throw new Error(`${issue.slug} can't be sent before ${issue.sendAt}.`);
  if ((await approvalState(issue)) !== "approved") throw new Error(`${issue.slug} hasn't been approved.`);
  const source = await issueSource(issue);

  const people = await prisma.subscriber.findMany({
    where: stillToSend(issue, Date.now()),
    orderBy: { createdAt: "asc" },
    take: BATCH,
    select: { id: true },
  });

  const result = { sent: 0, failed: 0, unclear: 0 };
  for (const { id } of people) {
    if (!(await claim(issue.slug, id))) continue;
    const row = { issue_subscriberId: { issue: issue.slug, subscriberId: id } };

    // Looked up at the last moment, in case they unsubscribed during the run.
    const person = await prisma.subscriber.findFirst({ where: { id, ...NEWSLETTER_AUDIENCE }, select: { id: true, email: true } });
    if (!person) {
      await prisma.newsletterDelivery.deleteMany({ where: { issue: issue.slug, subscriberId: id } });
      continue;
    }

    try {
      await send({ ...issueEmail(issue, source, person), idempotencyKey: `newsletter/${issue.slug}/${id}` });
    } catch (error) {
      console.error(`[newsletter] ${issue.slug} failed for subscriber ${id}:`, (error as Error).message);
      if (error instanceof EmailRejectedError) {
        await prisma.newsletterDelivery.update({ where: row, data: { status: "FAILED" } });
        result.failed++;
        // Over the sending limit: everyone after this would fail too.
        if (error.status === 429) break;
      } else {
        // No answer, so it may have gone out. Stays "SENDING"; see claimable().
        result.unclear++;
      }
      continue;
    }
    await prisma.newsletterDelivery.update({ where: row, data: { status: "SENT", sentAt: new Date() } });
    result.sent++;
    if (pauseMs) await new Promise((resolve) => setTimeout(resolve, pauseMs));
  }
  return result;
}

/** How long after its date the timer keeps trying (retries, large lists). */
const TIMER_WINDOW_MS = 48 * 3_600_000;

/**
 * Called by the timer (see vercel.json). Checks the dates first, so on an
 * ordinary day it never touches the database.
 */
export async function sendDueIssues(options: Options = {}, issues = NEWSLETTER_ISSUES) {
  const now = options.now ?? new Date();
  const due = issues.filter((i) => isDue(i, now) && now.getTime() < new Date(i.sendAt).getTime() + TIMER_WINDOW_MS);
  if (due.length === 0 || newsletterMode() === "off") return [];
  const results = [];
  for (const issue of due) {
    const approval = await approvalState(issue);
    results.push({ issue: issue.slug, approval, ...(approval === "approved" ? await sendIssue(issue, options) : {}) });
  }
  return results;
}

/** One copy to one address. Not recorded, and doesn't affect who gets the real one. */
export async function sendTestIssue(issue: NewsletterIssue, email: string, send: (message: Message) => Promise<void> = sendEmail) {
  if (newsletterMode() === "off") throw new Error("Newsletters can't be sent from this copy of the site.");
  const source = await issueSource(issue);
  const subscriber = await prisma.subscriber.findUnique({ where: { email }, select: { id: true, email: true } });
  if (subscriber) {
    const message = issueEmail(issue, source, subscriber);
    await send({ ...message, subject: `[Test] ${message.subject}` });
  } else {
    // There is no subscription to manage, so the link just opens the site.
    const html = personalise(source, SITE_URL);
    await send({ to: email, subject: `[Test] ${issue.subject}`, html, text: toPlainText(html) });
  }
  return { hasWorkingUnsubscribe: !!subscriber };
}
