"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

// Vercel Web Analytics, with private link details removed before anything is
// sent: email-link pages carry signed tokens (?s=…&t=…), the survey link from
// an email carries a subscriber reference (?ref=…), and admin pages carry
// nothing we want recorded. For these pages only the path is kept.
const STRIP_QUERY = ["/email/", "/api/email/", "/admin/", "/marketplace/survey"];

function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  try {
    const url = new URL(event.url);
    if (STRIP_QUERY.some((p) => url.pathname.startsWith(p))) {
      url.search = "";
      return { ...event, url: url.toString() };
    }
  } catch {
    // Not a URL we can read: drop it rather than risk sending a token.
    return null;
  }
  return event;
}

export function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
