import { prisma } from "@/lib/prisma";
import { CONSENT_VERSION, type SignupSource } from "./options";
import { confirmationEmail, sendEmail } from "./email";
import type { SurveyAnswers } from "./validation";

// Sign-ups, confirmations and preference changes. The same answer goes back to
// the visitor whether or not the address was already on the list, so the forms
// can't be used to find out who has signed up.

/** At most one confirmation email per address in this many minutes. */
const RESEND_AFTER_MINUTES = 10;

export type SignupRequest = {
  email: string;
  firstName: string | null;
  source: SignupSource;
  wantsLaunch: boolean;
  wantsMarketing: boolean;
  marketingConsentSource: "waitlist-checkbox" | "newsletter-form" | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  referrerHost: string | null;
};

export type SignupResult = { subscriberId: string; isNew: boolean };

export async function signUp(req: SignupRequest): Promise<SignupResult> {
  const now = new Date();
  const kind = req.wantsLaunch ? "waitlist" : "newsletter";
  const existing = await prisma.subscriber.findUnique({ where: { email: req.email } });

  if (!existing) {
    try {
      const created = await prisma.subscriber.create({
        data: {
          email: req.email,
          firstName: req.firstName,
          source: req.source,
          utmSource: req.utmSource,
          utmMedium: req.utmMedium,
          utmCampaign: req.utmCampaign,
          referrerHost: req.referrerHost,
          launchNotify: req.wantsLaunch,
          waitlistJoinedAt: req.wantsLaunch ? now : null,
          marketingConsent: req.wantsMarketing,
          marketingConsentAt: req.wantsMarketing ? now : null,
          marketingConsentSource: req.wantsMarketing ? req.marketingConsentSource : null,
          marketingConsentVersion: req.wantsMarketing ? CONSENT_VERSION : null,
          confirmationSentAt: now,
        },
      });
      await sendConfirmation(created, now, kind);
      return { subscriberId: created.id, isNew: true };
    } catch (error) {
      // Two sign-ups for the same address at the same moment: the second
      // loses the race on the unique email and is handled as a repeat.
      if ((error as { code?: string }).code !== "P2002") throw error;
      return signUp(req);
    }
  }

  const canResend =
    !existing.confirmationSentAt ||
    now.getTime() - existing.confirmationSentAt.getTime() > RESEND_AFTER_MINUTES * 60_000;

  // Not confirmed yet: record what they asked for and resend the confirmation.
  // Nothing is emailed to an unconfirmed address apart from confirmations.
  if (!existing.emailVerifiedAt) {
    const addsMarketing = req.wantsMarketing && !existing.marketingConsent;
    const updated = await prisma.subscriber.update({
      where: { id: existing.id },
      data: {
        firstName: existing.firstName ?? req.firstName,
        ...(req.wantsLaunch && !existing.launchNotify ? { launchNotify: true, waitlistJoinedAt: now } : {}),
        ...(addsMarketing
          ? {
              marketingConsent: true,
              marketingConsentAt: now,
              marketingConsentSource: req.marketingConsentSource,
              marketingConsentVersion: CONSENT_VERSION,
            }
          : {}),
        ...(canResend ? { confirmationSentAt: now } : {}),
      },
    });
    if (canResend) await sendConfirmation(updated, now, updated.launchNotify ? "waitlist" : "newsletter");
    return { subscriberId: existing.id, isNew: false };
  }

  // Already confirmed. Anything new (or coming back after unsubscribing) waits
  // for a fresh confirmation, so nobody can add email to someone else's inbox.
  const unsubscribed = !!existing.unsubscribedAt;
  const addsLaunch = req.wantsLaunch && (unsubscribed || !existing.launchNotify);
  const addsMarketing = req.wantsMarketing && (unsubscribed || !existing.marketingConsent);
  if (addsLaunch || addsMarketing) {
    const updated = await prisma.subscriber.update({
      where: { id: existing.id },
      data: {
        firstName: existing.firstName ?? req.firstName,
        pendingLaunchNotify: existing.pendingLaunchNotify || addsLaunch,
        pendingMarketingConsent: existing.pendingMarketingConsent || addsMarketing,
        ...(addsMarketing ? { marketingConsentSource: req.marketingConsentSource } : {}),
        ...(canResend ? { confirmationSentAt: now } : {}),
      },
    });
    if (canResend) await sendConfirmation(updated, now, addsLaunch ? "waitlist" : "newsletter");
  }
  return { subscriberId: existing.id, isNew: false };
}

async function sendConfirmation(
  subscriber: { id: string; email: string; firstName: string | null },
  sentAt: Date,
  kind: "waitlist" | "newsletter",
) {
  try {
    await sendEmail(confirmationEmail(subscriber, sentAt, kind));
  } catch (error) {
    // The sign-up itself is saved either way; the confirmation can be resent
    // by signing up again. Log without the address.
    console.error(`[waitlist] confirmation email failed for subscriber ${subscriber.id}:`, (error as Error).message);
  }
}

/**
 * Uses a confirmation link. Applies anything that was waiting, and lifts an
 * earlier unsubscribe, because only the newest link works and it was sent to
 * this inbox. Returns what the person is now subscribed to.
 */
export async function confirmSubscriber(subscriberId: string) {
  const s = await prisma.subscriber.findUniqueOrThrow({ where: { id: subscriberId } });
  const now = new Date();
  // Unsubscribing switches both flags off, so this is "what they had, plus
  // what was waiting for this confirmation".
  const launch = s.launchNotify || s.pendingLaunchNotify;
  const marketing = s.marketingConsent || s.pendingMarketingConsent;

  return prisma.subscriber.update({
    where: { id: s.id },
    data: {
      emailVerifiedAt: s.emailVerifiedAt ?? now,
      unsubscribedAt: launch || marketing ? null : s.unsubscribedAt,
      launchNotify: launch,
      waitlistJoinedAt: launch ? (s.waitlistJoinedAt ?? now) : s.waitlistJoinedAt,
      marketingConsent: marketing,
      ...(s.pendingMarketingConsent ? { marketingConsentAt: now, marketingConsentVersion: CONSENT_VERSION } : {}),
      pendingLaunchNotify: false,
      pendingMarketingConsent: false,
      // Using the link spends it.
      confirmationSentAt: null,
    },
  });
}

/** Saves choices from the email-preferences page. Turning both off is an unsubscribe. */
export async function updatePreferences(subscriberId: string, prefs: { launch: boolean; marketing: boolean }) {
  const s = await prisma.subscriber.findUniqueOrThrow({ where: { id: subscriberId } });
  // This page can only keep or remove subscriptions. Adding one goes through
  // a form and a new confirmation email.
  const launch = prefs.launch && s.launchNotify;
  const marketing = prefs.marketing && s.marketingConsent;
  return prisma.subscriber.update({
    where: { id: s.id },
    data: {
      launchNotify: launch,
      marketingConsent: marketing,
      pendingLaunchNotify: false,
      pendingMarketingConsent: false,
      unsubscribedAt: launch || marketing ? null : (s.unsubscribedAt ?? new Date()),
    },
  });
}

export async function unsubscribeAll(subscriberId: string) {
  return updatePreferences(subscriberId, { launch: false, marketing: false });
}

/**
 * Saves a survey. A subscriber answering again replaces their earlier answers
 * rather than counting twice.
 */
export async function saveSurvey(answers: SurveyAnswers, subscriberId: string | null, source: string | null, startId: string | null) {
  const subscriber = subscriberId
    ? await prisma.subscriber.findUnique({ where: { id: subscriberId }, select: { id: true } })
    : null;
  const data = { ...answers, source };

  await prisma.$transaction(async (tx) => {
    if (subscriber) {
      await tx.surveyResponse.upsert({
        where: { subscriberId: subscriber.id },
        create: { ...data, subscriberId: subscriber.id },
        update: { ...data, createdAt: new Date() },
      });
      await tx.subscriber.update({ where: { id: subscriber.id }, data: { surveyCompletedAt: new Date() } });
    } else {
      await tx.surveyResponse.create({ data });
    }
    if (startId) {
      await tx.surveyStart.updateMany({ where: { id: startId, completedAt: null }, data: { completedAt: new Date() } });
    }
  });
}
