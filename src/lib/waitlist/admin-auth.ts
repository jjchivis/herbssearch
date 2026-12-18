import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";

// Sign-in for the business owner's marketplace dashboard. The live site has no
// user accounts yet (the marketplace's Better Auth sign-in exists only on the
// marketplace test branch), so the dashboard uses one strong password kept in
// a server environment variable. When the marketplace launches with accounts,
// swap requireAdmin() for the account-based admin check.
//
// Without ADMIN_DASHBOARD_PASSWORD and ADMIN_SESSION_SECRET, every /admin page
// answers 404, so nothing is exposed by default.

export const ADMIN_COOKIE = "hs_admin";
const SESSION_HOURS = 12;

function settings() {
  const password = process.env.ADMIN_DASHBOARD_PASSWORD ?? "";
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  if (password.length < 12 || secret.length < 32) return null;
  return { password, secret };
}

export function adminEnabled() {
  return settings() !== null;
}

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

/** Constant-time password check. */
export function passwordMatches(attempt: string): boolean {
  const s = settings();
  if (!s) return false;
  return timingSafeEqual(digest(attempt), digest(s.password));
}

// The session is "expiry.signature". The signature also covers a fingerprint
// of the password, so changing the password signs everyone out.
function signature(expires: number, s: { password: string; secret: string }) {
  const fingerprint = digest(s.password).toString("base64url");
  return createHmac("sha256", s.secret).update(`admin\n${expires}\n${fingerprint}`).digest("base64url");
}

export async function startAdminSession() {
  const s = settings();
  if (!s) notFound();
  const expires = Date.now() + SESSION_HOURS * 3_600_000;
  (await cookies()).set(ADMIN_COOKIE, `${expires}.${signature(expires, s)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_HOURS * 3600,
  });
}

export async function endAdminSession() {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" });
}

export async function isAdmin(): Promise<boolean> {
  const s = settings();
  if (!s) return false;
  const value = (await cookies()).get(ADMIN_COOKIE)?.value ?? "";
  const [expiresText, sig] = value.split(".");
  const expires = Number(expiresText);
  if (!sig || !Number.isFinite(expires) || expires < Date.now()) return false;
  const expected = Buffer.from(signature(expires, s));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** Use at the top of every admin page and export. */
export async function requireAdmin(returnTo = "/admin/marketplace") {
  if (!adminEnabled()) notFound();
  if (!(await isAdmin())) redirect(`/admin/sign-in?next=${encodeURIComponent(returnTo)}`);
}
