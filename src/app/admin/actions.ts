"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { endAdminSession, passwordMatches, startAdminSession } from "@/lib/waitlist/admin-auth";
import { LIMITS, visitorIp, withinLimit } from "@/lib/waitlist/rate-limit";

function safeNext(raw: FormDataEntryValue | null) {
  const next = typeof raw === "string" ? raw : "";
  return next.startsWith("/admin/") && !next.startsWith("//") ? next : "/admin/marketplace";
}

export async function adminSignIn(formData: FormData) {
  const next = safeNext(formData.get("next"));
  if (!(await withinLimit(LIMITS.adminSignIn, visitorIp(await headers())))) {
    redirect(`/admin/sign-in?error=busy&next=${encodeURIComponent(next)}`);
  }
  if (!passwordMatches(String(formData.get("password") ?? ""))) {
    redirect(`/admin/sign-in?error=wrong&next=${encodeURIComponent(next)}`);
  }
  await startAdminSession();
  redirect(next);
}

export async function adminSignOut() {
  await endAdminSession();
  redirect("/admin/sign-in");
}
