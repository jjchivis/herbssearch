"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { findIssue, isDue } from "@/content/newsletters";
import { requireAdmin } from "@/lib/waitlist/admin-auth";
import { approveIssue, cancelApproval, sendIssue, sendTestIssue } from "@/lib/waitlist/newsletter";
import { LIMITS, visitorIp, withinLimit } from "@/lib/waitlist/rate-limit";
import { isValidEmail, normalizeEmail } from "@/lib/waitlist/validation";

const PAGE = "/admin/newsletters";

function back(params: Record<string, string | number>): never {
  redirect(`${PAGE}?${new URLSearchParams(Object.entries(params).map(([k, v]) => [k, String(v)]))}`);
}

export async function sendTest(formData: FormData) {
  await requireAdmin(PAGE);
  const issue = findIssue(formData.get("issue"));
  if (!issue) back({ result: "error" });
  const email = normalizeEmail(formData.get("email"));
  if (!isValidEmail(email)) back({ result: "bad-email" });
  if (!(await withinLimit(LIMITS.newsletterTest, visitorIp(await headers())))) back({ result: "busy" });

  let outcome: Record<string, string>;
  try {
    const { hasWorkingUnsubscribe } = await sendTestIssue(issue, email);
    outcome = { result: hasWorkingUnsubscribe ? "test-sent" : "test-sent-guest" };
  } catch (error) {
    console.error("[newsletter] test failed:", (error as Error).message);
    outcome = { result: "error" };
  }
  back(outcome);
}

/** Before the issue's date this only schedules it; from then on it sends straight away. */
export async function approve(formData: FormData) {
  await requireAdmin(PAGE);
  const issue = findIssue(formData.get("issue"));
  if (!issue) back({ result: "error" });
  if (String(formData.get("confirm") ?? "").trim().toUpperCase() !== "APPROVE") back({ result: "not-confirmed" });

  let outcome: Record<string, string | number>;
  try {
    await approveIssue(issue);
    outcome = isDue(issue) ? { result: "sent", ...(await sendIssue(issue)) } : { result: "approved" };
  } catch (error) {
    console.error("[newsletter] send stopped:", (error as Error).message);
    outcome = { result: "error" };
  }
  back(outcome);
}

export async function cancel(formData: FormData) {
  await requireAdmin(PAGE);
  const issue = findIssue(formData.get("issue"));
  if (!issue) back({ result: "error" });
  await cancelApproval(issue);
  back({ result: "cancelled" });
}
