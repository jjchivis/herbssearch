import type { Metadata } from "next";
import Link from "next/link";
import { EmailPage, primaryButton, secondaryButton } from "@/components/marketplace/email-page";

export const metadata: Metadata = { title: "Email confirmed", robots: { index: false, follow: false } };

export default async function ConfirmedPage({ searchParams }: PageProps<"/email/confirmed">) {
  const { for: what, survey } = await searchParams;
  const waitlist = what === "waitlist" || what === "both";
  const surveyDone = survey === "done";

  return (
    <EmailPage eyebrow="Thank you" title="Your email is confirmed">
      <p className="text-[16px] leading-relaxed text-[var(--foreground)]/85">
        {waitlist
          ? "You're on the Herbs Search Marketplace waitlist. We'll let you know as soon as the marketplace opens."
          : "Your subscription is confirmed. Look out for botanical discoveries, seasonal recipes and marketplace updates."}
      </p>
      {waitlist && !surveyDone && (
        <p className="text-[15px] leading-relaxed text-[var(--muted)]">
          Help us create a collection you&rsquo;ll love by completing our optional one-minute survey.
        </p>
      )}
      <div className="flex flex-wrap justify-center gap-3">
        {waitlist && !surveyDone ? (
          <Link href="/marketplace/survey" className={primaryButton}>
            Take the Survey
          </Link>
        ) : (
          <Link href="/herbs" className={primaryButton}>
            Explore the library
          </Link>
        )}
        <Link href="/" className={secondaryButton}>
          Back to Herbs Search
        </Link>
      </div>
    </EmailPage>
  );
}
