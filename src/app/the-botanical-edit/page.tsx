import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BotanicalEditIssue } from "@/components/botanical-edit-issue";
import { publishedIssues } from "@/content/newsletters";
import { issueMetadata } from "./metadata";

// The newest issue. Checked on every visit, so it opens exactly on its date.
export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return issueMetadata(publishedIssues()[0]);
}

export default function BotanicalEditPage() {
  const issue = publishedIssues()[0];
  if (!issue) notFound();
  return <BotanicalEditIssue issue={issue} />;
}
