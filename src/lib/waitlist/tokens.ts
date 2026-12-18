import { createHash, createHmac, timingSafeEqual } from "node:crypto";

// Signed links and cookies. A token proves the server made it (for this
// purpose and this subscriber) without storing anything extra in the database.
// Links carry only the random subscriber id and the signature, never an email.

function secret(): string {
  const value = process.env.EMAIL_TOKEN_SECRET;
  if (value && value.length >= 32) return value;
  if (process.env.NODE_ENV === "production") {
    throw new Error("EMAIL_TOKEN_SECRET must be set (at least 32 characters).");
  }
  return "local-development-only-secret-do-not-use-in-production";
}

export type TokenPurpose = "confirm" | "preferences" | "survey";

function sign(purpose: TokenPurpose, ...parts: string[]): string {
  return createHmac("sha256", secret()).update([purpose, ...parts].join("\n")).digest("base64url");
}

function same(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/**
 * Confirmation links are tied to the moment the email was sent, so only the
 * newest confirmation email works and an old one can't undo an unsubscribe.
 */
export function confirmToken(subscriberId: string, sentAt: Date): string {
  return sign("confirm", subscriberId, String(sentAt.getTime()));
}
export function checkConfirmToken(subscriberId: string, sentAt: Date | null, token: string): boolean {
  return !!sentAt && same(confirmToken(subscriberId, sentAt), token);
}

/** Email-preferences and unsubscribe links. They stay valid, as unsubscribe links must. */
export function preferencesToken(subscriberId: string): string {
  return sign("preferences", subscriberId);
}
export function checkPreferencesToken(subscriberId: string, token: string): boolean {
  return same(preferencesToken(subscriberId), token);
}

/** "id.signature", used in the survey cookie and the survey link in emails. */
export function surveyRef(subscriberId: string): string {
  return `${subscriberId}.${sign("survey", subscriberId)}`;
}
export function subscriberIdFromSurveyRef(ref: unknown): string | null {
  if (typeof ref !== "string") return null;
  const [id, signature] = ref.split(".");
  if (!id || !signature || id.length > 40) return null;
  return same(sign("survey", id), signature) ? id : null;
}

/** One-way, keyed hash, used so rate limits never store visitor IP addresses. */
export function hashKey(value: string): string {
  return createHash("sha256").update(secret()).update("\n").update(value).digest("base64url");
}
