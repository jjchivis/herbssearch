"use server";

import { track } from "@vercel/analytics/server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { linkBase } from "@/lib/waitlist/email";
import { SURVEY_COOKIE } from "@/lib/waitlist/http";
import { LIMITS, visitorIp, withinLimit } from "@/lib/waitlist/rate-limit";
import { confirmSubscriber, unsubscribeAll, updatePreferences } from "@/lib/waitlist/subscribers";
import { checkConfirmToken, checkPreferencesToken, surveyRef } from "@/lib/waitlist/tokens";

// Buttons on the pages reached from email links. Opening a link changes
// nothing (email security scanners open links automatically); pressing the
// button on the page does.

async function allowed() {
  return withinLimit(LIMITS.emailAction, visitorIp(await headers()));
}

export async function confirmAction(formData: FormData) {
  const s = String(formData.get("s") ?? "");
  const t = String(formData.get("t") ?? "");
  if (!(await allowed())) redirect(`/email/confirm?s=${encodeURIComponent(s)}&t=${encodeURIComponent(t)}&error=busy`);

  const subscriber = s ? await prisma.subscriber.findUnique({ where: { id: s } }) : null;
  if (!subscriber || !checkConfirmToken(subscriber.id, subscriber.confirmationSentAt, t)) {
    redirect(`/email/confirm?s=${encodeURIComponent(s)}&t=invalid`);
  }

  const updated = await confirmSubscriber(subscriber.id);
  if (updated.launchNotify) {
    // The analytics event would otherwise report the page address from the
    // Referer header, which contains the confirmation token.
    const eventHeaders = new Headers(await headers());
    eventHeaders.set("referer", `${linkBase()}/email/confirm`);
    await track("waitlist_email_confirmed", {}, { headers: eventHeaders }).catch(() => {});
    (await cookies()).set(SURVEY_COOKIE, surveyRef(updated.id), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  const what = updated.launchNotify && updated.marketingConsent ? "both" : updated.launchNotify ? "waitlist" : "newsletter";
  redirect(`/email/confirmed?for=${what}${updated.surveyCompletedAt ? "&survey=done" : ""}`);
}

export async function preferencesAction(formData: FormData) {
  const s = String(formData.get("s") ?? "");
  const t = String(formData.get("t") ?? "");
  const back = `/email/preferences?s=${encodeURIComponent(s)}&t=${encodeURIComponent(t)}`;
  if (!s || !checkPreferencesToken(s, t)) redirect(back);
  if (!(await allowed())) redirect(`${back}&error=busy`);
  const exists = await prisma.subscriber.findUnique({ where: { id: s }, select: { id: true } });
  if (!exists) redirect(back);

  if (formData.get("intent") === "unsubscribe-all") {
    await unsubscribeAll(s);
  } else {
    await updatePreferences(s, { launch: formData.get("launch") === "on", marketing: formData.get("marketing") === "on" });
  }
  redirect(`${back}&saved=1`);
}
