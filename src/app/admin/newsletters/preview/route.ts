import { notFound } from "next/navigation";
import { findIssue } from "@/content/newsletters";
import { adminEnabled, isAdmin } from "@/lib/waitlist/admin-auth";
import { issueSource } from "@/lib/waitlist/newsletter";
import { personalise } from "@/lib/waitlist/newsletter-html";

// GET /admin/newsletters/preview?issue=2027-01 — the email as people will see it.
export async function GET(request: Request) {
  if (!adminEnabled()) notFound();
  if (!(await isAdmin())) return new Response("Sign in first", { status: 401 });
  const issue = findIssue(new URL(request.url).searchParams.get("issue"));
  if (!issue) notFound();
  return new Response(personalise(await issueSource(issue), "#"), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "Content-Security-Policy": "script-src 'none'; frame-ancestors 'self'",
    },
  });
}
