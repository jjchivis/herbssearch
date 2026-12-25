import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BotanicalEditIssue } from "@/components/botanical-edit-issue";
import { publishedIssues } from "@/content/newsletters";
import { issueMetadata } from "../metadata";

export const dynamic = "force-dynamic";

const find = (slug: string) => publishedIssues().find((issue) => issue.slug === slug);

export async function generateMetadata({ params }: PageProps<"/the-botanical-edit/[slug]">): Promise<Metadata> {
  return issueMetadata(find((await params).slug));
}

export default async function BotanicalEditIssuePage({ params }: PageProps<"/the-botanical-edit/[slug]">) {
  const issue = find((await params).slug);
  if (!issue) notFound();
  return <BotanicalEditIssue issue={issue} />;
}
