// Checks every value that arrives from the public forms. Pure functions, no
// database or network, so they run in tests and on the server alike. The
// browser runs its own checks for convenience; these are the ones that count.

import {
  BOTANICALS,
  CHANNELS,
  MAX_PRIORITIES,
  MAX_WRITE_IN,
  PRICE_RANGES,
  PRIORITIES,
  PRODUCT_CATEGORIES,
  PURCHASE_FREQUENCIES,
  SIGNUP_SOURCES,
  type Choice,
  type SignupSource,
} from "./options";

const MAX_EMAIL = 254;
const MAX_NAME = 60;

/** Trimmed and lower-cased. Dots and "+tags" are kept: they can be different inboxes. */
export function normalizeEmail(raw: unknown): string {
  return typeof raw === "string" ? raw.trim().toLowerCase() : "";
}

// Practical rather than exhaustive: one @, no spaces, a dot in the domain,
// sensible lengths. Real deliverability is proven by the confirmation email.
const EMAIL_PATTERN = /^[^\s@"<>()[\],;:\\]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/;

export function isValidEmail(email: string): boolean {
  if (!email || email.length > MAX_EMAIL) return false;
  const [local, domain] = email.split("@");
  if (!local || local.length > 64 || !domain) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  const tld = domain.split(".").pop() ?? "";
  if (tld.length < 2 || /^\d+$/.test(tld)) return false;
  return EMAIL_PATTERN.test(email);
}

/** Optional first name: trimmed, control characters and angle brackets removed, length capped. */
export function cleanFirstName(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const name = raw
    .replace(/[\u0000-\u001f\u007f<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_NAME);
  return name || null;
}

export function cleanSource(raw: unknown): SignupSource {
  return typeof raw === "string" && (SIGNUP_SOURCES as readonly string[]).includes(raw)
    ? (raw as SignupSource)
    : "other";
}

/** UTM values and similar tags: short, plain characters only. */
export function cleanTag(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const tag = raw.trim().slice(0, 100).replace(/[^\w\-.~ +%/]/g, "");
  return tag || null;
}

/** Only the host name of a referring page is kept, never its path or query. */
export function referrerHostOf(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw) return null;
  try {
    const host = new URL(raw).hostname.toLowerCase();
    return host && host.length <= 253 ? host : null;
  } catch {
    return null;
  }
}

function cleanWriteIn(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const text = raw.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, MAX_WRITE_IN);
  return text || null;
}

function pickMany(raw: unknown, choices: Choice[], max = choices.length): string[] | null {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw)) return null;
  const allowed = new Set(choices.map((c) => c.value));
  const picked = [...new Set(raw.filter((v): v is string => typeof v === "string"))];
  if (picked.some((v) => !allowed.has(v)) || picked.length > max) return null;
  return picked;
}

function pickOne(raw: unknown, choices: Choice[]): string | null | undefined {
  if (raw === undefined || raw === null || raw === "") return null;
  return typeof raw === "string" && choices.some((c) => c.value === raw) ? raw : undefined;
}

export type SurveyAnswers = {
  productCategories: string[];
  productOther: string | null;
  botanicals: string[];
  botanicalsOther: string | null;
  purchaseFrequency: string | null;
  priorities: string[];
  priceRange: string | null;
  channels: string[];
  channelsOther: string | null;
};

/**
 * Every question is optional, but an entirely empty survey is refused. Unknown
 * choices, too many priorities or wrong types reject the whole submission.
 * Write-ins are kept only when "Other" is ticked.
 */
export function parseSurvey(body: Record<string, unknown>): { ok: true; answers: SurveyAnswers } | { ok: false; error: string } {
  const productCategories = pickMany(body.productCategories, PRODUCT_CATEGORIES);
  const botanicals = pickMany(body.botanicals, BOTANICALS);
  const priorities = pickMany(body.priorities, PRIORITIES, MAX_PRIORITIES);
  const channels = pickMany(body.channels, CHANNELS);
  const purchaseFrequency = pickOne(body.purchaseFrequency, PURCHASE_FREQUENCIES);
  const priceRange = pickOne(body.priceRange, PRICE_RANGES);

  if (!productCategories || !botanicals || !channels || purchaseFrequency === undefined || priceRange === undefined) {
    return { ok: false, error: "Some answers weren't recognised. Please reload the page and try again." };
  }
  if (!priorities) {
    return { ok: false, error: `Please choose up to ${MAX_PRIORITIES} things that matter most.` };
  }

  const answers: SurveyAnswers = {
    productCategories,
    productOther: productCategories.includes("other") ? cleanWriteIn(body.productOther) : null,
    botanicals,
    botanicalsOther: botanicals.includes("other") ? cleanWriteIn(body.botanicalsOther) : null,
    purchaseFrequency,
    priorities,
    priceRange,
    channels,
    channelsOther: channels.includes("other") ? cleanWriteIn(body.channelsOther) : null,
  };

  const answered =
    answers.productCategories.length +
    answers.botanicals.length +
    answers.priorities.length +
    answers.channels.length +
    (answers.purchaseFrequency ? 1 : 0) +
    (answers.priceRange ? 1 : 0);
  if (answered === 0) return { ok: false, error: "Please answer at least one question." };

  return { ok: true, answers };
}

/**
 * Simple bot checks for public forms: a hidden "website" field people never
 * see, and a minimum time between the form appearing and being sent. The
 * browser measures that time itself (`elapsedMs`), so a wrong clock on the
 * visitor's device doesn't matter.
 */
export function looksAutomated(body: Record<string, unknown>): boolean {
  if (typeof body.website === "string" && body.website.trim() !== "") return true;
  const elapsed = Number(body.elapsedMs);
  if (!Number.isFinite(elapsed)) return true;
  return elapsed < 1500;
}
