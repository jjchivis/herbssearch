import { BUSINESS_ADDRESS_ONE_LINE, BUSINESS_NAME } from "@/lib/business";
import { SITE_URL } from "@/lib/site-url";
import { confirmToken, preferencesToken, surveyRef } from "./tokens";

// Waitlist and newsletter email, sent through Resend's REST API (no extra
// package). Without RESEND_API_KEY, local development prints the email to the
// server log so the whole flow can be tried before Resend is set up.
//
// The emails written here are confirmations that a visitor asked for by filling
// in a form. Newsletters are in newsletter.ts. Nothing sends the marketplace
// launch announcement; that needs the business owner's go-ahead and a separate
// sending step.

export type Message = {
  to: string;
  subject: string;
  text: string;
  html: string;
  headers?: Record<string, string>;
  /** Resend ignores a repeat of the same key for 24 hours. */
  idempotencyKey?: string;
};

/** Resend answered and refused the email, so it definitely wasn't sent. */
export class EmailRejectedError extends Error {
  constructor(
    readonly status: number,
    detail: string,
  ) {
    super(`Resend returned ${status}: ${detail}`);
  }
}

export async function sendEmail({ idempotencyKey, ...message }: Message): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.VERCEL_ENV === "production") {
      throw new Error("RESEND_API_KEY is not set, so email can't be sent.");
    }
    console.log(`\n[email] To: ${message.to}\n[email] Subject: ${message.subject}\n${message.text}\n`);
    return;
  }
  const from = process.env.EMAIL_FROM;
  if (!from) throw new Error("EMAIL_FROM is not set.");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: JSON.stringify({ from, reply_to: process.env.EMAIL_REPLY_TO || undefined, ...message }),
  });
  if (res.ok) return;
  const detail = await res.text().catch(() => "");
  // A 5xx can happen after the email was accepted, so it isn't a clear no.
  if (res.status >= 500) throw new Error(`Resend returned ${res.status}: ${detail}`);
  throw new EmailRejectedError(res.status, detail);
}

/**
 * The address links in emails point at. The live site always uses the public
 * www address; previews and local copies use their own address so their links
 * reach their own database. Never taken from the request, so a forged Host
 * header can't put someone else's link into an email.
 */
export function linkBase(): string {
  if (process.env.VERCEL_ENV === "production") return SITE_URL;
  if (process.env.EMAIL_LINK_BASE_URL) return process.env.EMAIL_LINK_BASE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_BRANCH_URL) return `https://${process.env.VERCEL_BRANCH_URL}`;
  return "http://localhost:3000";
}

export function preferencesUrl(subscriberId: string) {
  return `${linkBase()}/email/preferences?s=${subscriberId}&t=${preferencesToken(subscriberId)}`;
}

export function unsubscribeHeaders(subscriberId: string) {
  const url = `${linkBase()}/api/email/unsubscribe?s=${subscriberId}&t=${preferencesToken(subscriberId)}`;
  return { "List-Unsubscribe": `<${url}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" };
}

const esc = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Colours from the site: forest green, ivory/parchment, terracotta.
const C = {
  band: "#17280f",
  ivory: "#fbf6e8",
  parchment: "#f3ead7",
  ink: "#1f3616",
  muted: "#3f5a36",
  border: "#dccdaa",
  terracotta: "#ab5030",
};

type Block =
  | { kind: "heading"; text: string }
  | { kind: "p"; text: string }
  | { kind: "button"; text: string; href: string }
  | { kind: "links"; items: { text: string; href: string }[] }
  | { kind: "signoff"; lines: string[] };

function renderHtml(preheader: string, blocks: Block[], footer: { reason: string; preferences: string }) {
  const serif = "Georgia, 'Times New Roman', serif";
  const sans = "Helvetica, Arial, sans-serif";
  const body = blocks
    .map((b) => {
      switch (b.kind) {
        case "heading":
          return `<h1 style="margin:0 0 16px;font-family:${serif};font-size:28px;line-height:1.2;font-weight:normal;color:${C.ink}">${esc(b.text)}</h1>`;
        case "p":
          return `<p style="margin:0 0 16px;font-family:${sans};font-size:16px;line-height:1.6;color:${C.ink}">${esc(b.text)}</p>`;
        case "button":
          return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px"><tr><td style="border-radius:999px;background:${C.terracotta}"><a href="${esc(b.href)}" style="display:inline-block;padding:14px 28px;font-family:${sans};font-size:15px;font-weight:bold;color:${C.ivory};text-decoration:none;border-radius:999px">${esc(b.text)}</a></td></tr></table>`;
        case "links":
          return `<ul style="margin:0 0 20px;padding-left:20px;font-family:${sans};font-size:15px;line-height:1.8;color:${C.ink}">${b.items
            .map((i) => `<li><a href="${esc(i.href)}" style="color:${C.terracotta}">${esc(i.text)}</a></li>`)
            .join("")}</ul>`;
        case "signoff":
          return `<p style="margin:24px 0 0;font-family:${serif};font-size:17px;line-height:1.5;color:${C.ink}">${b.lines
            .map((l, i) => (i === 0 ? `<em>${esc(l)}</em>` : esc(l)))
            .join("<br>")}</p>`;
      }
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Herbs Search</title></head>
<body style="margin:0;padding:0;background:${C.parchment}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.parchment}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${C.ivory};border:1px solid ${C.border};border-radius:12px;overflow:hidden">
<tr><td align="center" style="background:${C.band};padding:24px">
<img src="${SITE_URL}/brand/herbssearch-logo.png" width="160" alt="Herbs Search — Discover the Power of Plants" style="display:block;width:160px;height:auto;background:${C.ivory};border-radius:12px;padding:8px 14px">
</td></tr>
<tr><td style="padding:32px 32px 8px">${body}</td></tr>
<tr><td style="padding:16px 32px 32px;border-top:1px solid ${C.border}">
<p style="margin:0 0 8px;font-family:${sans};font-size:12px;line-height:1.6;color:${C.muted}">${esc(footer.reason)}</p>
<p style="margin:0 0 8px;font-family:${sans};font-size:12px;line-height:1.6;color:${C.muted}"><a href="${esc(footer.preferences)}" style="color:${C.muted}">Email preferences or unsubscribe</a> · <a href="${SITE_URL}/privacy" style="color:${C.muted}">Privacy Policy</a></p>
<p style="margin:0;font-family:${sans};font-size:12px;line-height:1.6;color:${C.muted}">${esc(BUSINESS_NAME)} · ${esc(BUSINESS_ADDRESS_ONE_LINE)}</p>
</td></tr>
</table></td></tr></table>
</body></html>`;
}

function renderText(blocks: Block[], footer: { reason: string; preferences: string }) {
  const lines = blocks.map((b) => {
    switch (b.kind) {
      case "heading":
      case "p":
        return b.text;
      case "button":
        return `${b.text}: ${b.href}`;
      case "links":
        return b.items.map((i) => `- ${i.text}: ${i.href}`).join("\n");
      case "signoff":
        return b.lines.join("\n");
    }
  });
  return [
    ...lines,
    "---",
    footer.reason,
    `Email preferences or unsubscribe: ${footer.preferences}`,
    `Privacy Policy: ${SITE_URL}/privacy`,
    `${BUSINESS_NAME} · ${BUSINESS_ADDRESS_ONE_LINE}`,
  ].join("\n\n");
}

type Recipient = { id: string; email: string; firstName: string | null };

/**
 * The email someone gets after a form: welcome + confirm for the waitlist, or
 * confirm-your-subscription for the newsletter. The confirm button is what
 * turns the address on (double opt-in).
 */
export function confirmationEmail(subscriber: Recipient, sentAt: Date, kind: "waitlist" | "newsletter"): Message {
  const base = linkBase();
  const confirmUrl = `${base}/email/confirm?s=${subscriber.id}&t=${confirmToken(subscriber.id, sentAt)}`;
  const surveyUrl = `${base}/marketplace/survey?ref=${surveyRef(subscriber.id)}`;
  const prefs = preferencesUrl(subscriber.id);
  const greeting = subscriber.firstName ? `Hello ${subscriber.firstName},` : null;

  const footer = {
    reason:
      kind === "waitlist"
        ? "You're receiving this because this address was entered on the Herbs Search marketplace waitlist. If that wasn't you, ignore this email and you won't hear from us again."
        : "You're receiving this because this address was entered in the Herbs Search newsletter form. If that wasn't you, ignore this email and you won't hear from us again.",
    preferences: prefs,
  };

  const blocks: Block[] =
    kind === "waitlist"
      ? [
          ...(greeting ? [{ kind: "p", text: greeting } as Block] : []),
          { kind: "heading", text: "Welcome to the Herbs Search community!" },
          {
            kind: "p",
            text: "Thank you for joining us as we develop a new destination for botanical discovery, herbal education and thoughtfully sourced products.",
          },
          { kind: "p", text: "Please confirm your email address so we can let you know when the marketplace opens:" },
          { kind: "button", text: "Confirm my email", href: confirmUrl },
          {
            kind: "p",
            text: "As we prepare our marketplace, we invite you to explore our botanical research library and help shape our opening collection by sharing your product preferences.",
          },
          {
            kind: "links",
            items: [
              { text: "Explore the botanical library", href: `${SITE_URL}/herbs` },
              { text: "Take the one-minute marketplace survey (optional)", href: surveyUrl },
            ],
          },
          { kind: "p", text: "We look forward to notifying you when our marketplace officially opens." },
          { kind: "signoff", lines: ["Discover the Power of Plants", BUSINESS_NAME, "www.herbssearch.com"] },
        ]
      : [
          ...(greeting ? [{ kind: "p", text: greeting } as Block] : []),
          { kind: "heading", text: "Rooted in Knowledge. Growing Together." },
          {
            kind: "p",
            text: "Thank you for subscribing to Herbs Search. Please confirm your email address to start receiving botanical discoveries, herbal research, seasonal recipes, home apothecary inspiration and marketplace updates.",
          },
          { kind: "button", text: "Confirm my subscription", href: confirmUrl },
          { kind: "links", items: [{ text: "Explore the botanical library", href: `${SITE_URL}/herbs` }] },
          { kind: "signoff", lines: ["Discover the Power of Plants", BUSINESS_NAME, "www.herbssearch.com"] },
        ];

  return {
    to: subscriber.email,
    subject:
      kind === "waitlist"
        ? "Welcome to Herbs Search — You're on the Waitlist!"
        : "Please confirm your Herbs Search subscription",
    html: renderHtml(
      kind === "waitlist" ? "Confirm your email to hear when the marketplace opens." : "One click to confirm your subscription.",
      blocks,
      footer,
    ),
    text: renderText(blocks, footer),
    headers: unsubscribeHeaders(subscriber.id),
  };
}
