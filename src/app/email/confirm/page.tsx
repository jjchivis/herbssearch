import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { checkConfirmToken } from "@/lib/waitlist/tokens";
import { EmailPage, primaryButton, secondaryButton } from "@/components/marketplace/email-page";
import { confirmAction } from "../actions";

export const metadata: Metadata = { title: "Confirm your email", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function ConfirmPage({ searchParams }: PageProps<"/email/confirm">) {
  const { s, t, error } = await searchParams;
  const id = typeof s === "string" ? s.slice(0, 40) : "";
  const token = typeof t === "string" ? t.slice(0, 100) : "";
  const subscriber = id
    ? await prisma.subscriber.findUnique({
        where: { id },
        select: { id: true, confirmationSentAt: true, emailVerifiedAt: true, pendingLaunchNotify: true, pendingMarketingConsent: true },
      })
    : null;
  const valid = !!subscriber && checkConfirmToken(subscriber.id, subscriber.confirmationSentAt, token);

  if (!valid) {
    const alreadyDone = subscriber?.emailVerifiedAt && !subscriber.pendingLaunchNotify && !subscriber.pendingMarketingConsent;
    return (
      <EmailPage eyebrow="Herbs Search" title={alreadyDone ? "You're already confirmed" : "This link has expired"}>
        <p className="text-[16px] leading-relaxed text-[var(--foreground)]/85">
          {alreadyDone
            ? "Your email address is already confirmed. There's nothing more to do."
            : "This confirmation link has already been used or a newer one has been sent. Please use the link in your most recent email from us, or sign up again to get a new one."}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/marketplace" className={primaryButton}>
            Visit the marketplace preview
          </Link>
          <Link href="/herbs" className={secondaryButton}>
            Explore the library
          </Link>
        </div>
      </EmailPage>
    );
  }

  return (
    <EmailPage eyebrow="One more step" title="Confirm your email address">
      <p className="text-[16px] leading-relaxed text-[var(--foreground)]/85">
        Press the button below to confirm this is your email address. We only send email you&rsquo;ve asked for, and
        you can unsubscribe at any time.
      </p>
      {error === "busy" && (
        <p role="alert" className="text-sm font-medium text-[var(--caution)]">
          Too many attempts. Please wait a few minutes and try again.
        </p>
      )}
      <form action={confirmAction}>
        <input type="hidden" name="s" value={id} />
        <input type="hidden" name="t" value={token} />
        <button type="submit" className={primaryButton}>
          Confirm my email
        </button>
      </form>
    </EmailPage>
  );
}
