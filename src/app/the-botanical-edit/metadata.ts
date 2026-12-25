import type { Metadata } from "next";
import type { NewsletterIssue } from "@/content/newsletters";
import { DEFAULT_OG_IMAGE } from "@/lib/og-image";

/** Says nothing about issues that aren't out yet. */
export function issueMetadata(issue: NewsletterIssue | undefined): Metadata {
  if (!issue) return { title: "Page not found", robots: { index: false } };
  const description = `${issue.title}: medicinal plants, herbal recipes and the science behind traditional herbal wisdom, from Herbs Search.`;
  return {
    title: issue.title,
    description,
    alternates: { canonical: `/the-botanical-edit/${issue.slug}` },
    openGraph: { title: issue.title, description, images: [DEFAULT_OG_IMAGE] },
  };
}
