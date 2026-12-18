"use client";

import { track } from "@vercel/analytics";

// Browser-side helpers for the waitlist, survey and newsletter forms:
// remembering how a visitor arrived (UTM tags, referring site) and sending
// analytics events. Events never carry email addresses, names or survey
// answers — only which form, where it was, and campaign tags.

const ATTRIBUTION_KEY = "hs_attribution";

export type Attribution = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  referrer?: string;
};

/** Called once per page load from the root layout. Keeps the first landing of the visit. */
export function captureAttribution() {
  try {
    if (sessionStorage.getItem(ATTRIBUTION_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    let referrer: string | undefined;
    if (document.referrer) {
      const ref = new URL(document.referrer);
      if (ref.hostname !== window.location.hostname) referrer = ref.origin;
    }
    const value: Attribution = {
      utmSource: params.get("utm_source") ?? undefined,
      utmMedium: params.get("utm_medium") ?? undefined,
      utmCampaign: params.get("utm_campaign") ?? undefined,
      referrer,
    };
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(value));
  } catch {
    // Storage blocked: sign-ups still work, just without campaign details.
  }
}

export function getAttribution(): Attribution {
  try {
    return JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY) ?? "{}");
  } catch {
    return {};
  }
}

export type WaitlistEvent =
  | "marketplace_page_view"
  | "waitlist_cta_clicked"
  | "waitlist_signup_completed"
  | "waitlist_email_confirmed"
  | "marketplace_survey_started"
  | "marketplace_survey_completed"
  | "newsletter_signup_completed";

type Props = Record<string, string | number | boolean | null>;

// Guards against the same event firing twice for one action (React may run
// effects twice in development; a double click shouldn't count twice).
const recent = new Map<string, number>();

export function trackEvent(name: WaitlistEvent, props: Props = {}, dedupeKey = "") {
  const key = `${name}|${dedupeKey}`;
  const now = Date.now();
  if (now - (recent.get(key) ?? 0) < 2000) return;
  recent.set(key, now);

  // Events sent before the analytics script has started (for example from a
  // page's first render) would be dropped; queue them the way the script's
  // own setup does, and it sends them once it loads.
  if (!window.va) {
    window.va = (...params: unknown[]) => {
      (window.vaq = window.vaq || []).push(params as [string, unknown?]);
    };
  }

  const { utmSource, utmCampaign } = getAttribution();
  track(name, {
    ...props,
    ...(utmSource ? { utm_source: utmSource.slice(0, 60) } : {}),
    ...(utmCampaign ? { utm_campaign: utmCampaign.slice(0, 60) } : {}),
  });
}

/** Posts JSON to one of the form endpoints and returns its { ok, error } answer. */
export async function postJson(url: string, body: unknown): Promise<{ ok: boolean; error?: string; [k: string]: unknown }> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, error: data.error ?? "Something went wrong. Please try again." };
    return { ok: true, ...data };
  } catch {
    return { ok: false, error: "We couldn't reach the server. Please check your connection and try again." };
  }
}

/** Milliseconds since `start` (a performance.now() reading), for the forms' bot check. */
export function elapsedSince(start: number) {
  return Math.round(performance.now() - start);
}
