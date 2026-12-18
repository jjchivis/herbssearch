import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { checkPreferencesToken } from "@/lib/waitlist/tokens";
import { EmailPage, primaryButton, secondaryButton } from "@/components/marketplace/email-page";
import { preferencesAction } from "../actions";

export const metadata: Metadata = { title: "Email preferences", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/** "j•••@example.com": enough to recognise your own address, not enough to read someone else's. */
function maskEmail(email: string) {
  const [local, domain] = email.split("@");
  return `${local.slice(0, 1)}•••@${domain}`;
}

export default async function PreferencesPage({ searchParams }: PageProps<"/email/preferences">) {
  const { s, t, saved, error } = await searchParams;
  const id = typeof s === "string" ? s.slice(0, 40) : "";
  const token = typeof t === "string" ? t.slice(0, 100) : "";
  const subscriber =
    id && checkPreferencesToken(id, token) ? await prisma.subscriber.findUnique({ where: { id } }) : null;

  if (!subscriber) {
    return (
      <EmailPage eyebrow="Email preferences" title="We couldn't open your preferences">
        <p className="text-[16px] leading-relaxed text-[var(--foreground)]/85">
          This link isn&rsquo;t complete. Please use the &ldquo;Email preferences or unsubscribe&rdquo; link at the bottom
          of any email from us, or <Link href="/contact" className="underline underline-offset-2">contact us</Link> and
          we&rsquo;ll remove you.
        </p>
      </EmailPage>
    );
  }

  const unsubscribed = !!subscriber.unsubscribedAt;
  const nothingToManage = !subscriber.launchNotify && !subscriber.marketingConsent;

  return (
    <EmailPage eyebrow="Email preferences" title={unsubscribed ? "You're unsubscribed" : "Choose what you receive"}>
      <p className="text-sm text-[var(--muted)]">For {maskEmail(subscriber.email)}</p>
      {saved && (
        <p role="status" className="rounded-lg bg-[var(--highlight-soft)] px-4 py-2 text-sm text-[var(--foreground)]">
          {unsubscribed ? "Done. You won't receive any more email from us." : "Your preferences are saved."}
        </p>
      )}
      {error === "busy" && (
        <p role="alert" className="text-sm font-medium text-[var(--caution)]">
          Too many attempts. Please wait a few minutes and try again.
        </p>
      )}

      {unsubscribed || nothingToManage ? (
        <>
          <p className="text-[16px] leading-relaxed text-[var(--foreground)]/85">
            You&rsquo;re not subscribed to any Herbs Search email. If you change your mind, you can join again from the
            marketplace page or the sign-up form at the bottom of any page.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/marketplace" className={secondaryButton}>
              Marketplace waitlist
            </Link>
          </div>
        </>
      ) : (
        <form action={preferencesAction} className="flex flex-col gap-5 text-left">
          <input type="hidden" name="s" value={id} />
          <input type="hidden" name="t" value={token} />
          <fieldset className="flex flex-col gap-3">
            <legend className="sr-only">Emails to receive</legend>
            {subscriber.launchNotify && (
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border)] p-4">
                <input type="checkbox" name="launch" defaultChecked className="mt-1 h-4 w-4 accent-[var(--highlight)]" />
                <span>
                  <span className="block font-medium text-[var(--foreground)]">Marketplace launch notice</span>
                  <span className="block text-sm text-[var(--muted)]">One email when the Herbs Search Marketplace opens.</span>
                </span>
              </label>
            )}
            {subscriber.marketingConsent && (
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border)] p-4">
                <input type="checkbox" name="marketing" defaultChecked className="mt-1 h-4 w-4 accent-[var(--highlight)]" />
                <span>
                  <span className="block font-medium text-[var(--foreground)]">Herbal education and updates</span>
                  <span className="block text-sm text-[var(--muted)]">
                    Herbal education, recipes, product updates and special offers.
                  </span>
                </span>
              </label>
            )}
          </fieldset>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button type="submit" name="intent" value="save" className={primaryButton}>
              Save preferences
            </button>
            <button type="submit" name="intent" value="unsubscribe-all" className={secondaryButton}>
              Unsubscribe from all
            </button>
          </div>
        </form>
      )}
    </EmailPage>
  );
}
