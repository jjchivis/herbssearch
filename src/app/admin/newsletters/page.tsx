import type { Metadata } from "next";
import Link from "next/link";
import { NEWSLETTER_ISSUES, isDue } from "@/content/newsletters";
import { requireAdmin } from "@/lib/waitlist/admin-auth";
import { approvalState, issueCounts, newsletterMode } from "@/lib/waitlist/newsletter";
import { approve, cancel, sendTest } from "./actions";
import { SubmitButton } from "./submit-button";

export const metadata: Metadata = { title: "The Botanical Edit (admin)", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
// Room for one batch of emails with a short pause between each.
export const maxDuration = 60;

const people = (n: number) => (n === 1 ? "1 person" : `${n.toLocaleString("en-US")} people`);

const eastern = (when: string | Date) =>
  `${new Date(when).toLocaleString("en-US", { dateStyle: "long", timeStyle: "short", timeZone: "America/New_York" })} Eastern`;

function resultMessage(params: Record<string, string | string[] | undefined>): { ok: boolean; text: string } | null {
  const n = (key: string) => Math.max(0, Number(params[key]) || 0);
  switch (params.result) {
    case "test-sent":
      return { ok: true, text: "Test sent. Check your inbox, and your spam folder if you don't see it." };
    case "test-sent-guest":
      return {
        ok: true,
        text: "Test sent. That address isn't a subscriber, so the Unsubscribe link in this test only opens the website. Subscribers get their own working link.",
      };
    case "sent": {
      const parts = [`Sent to ${people(n("sent"))}.`];
      if (n("failed")) parts.push(`${people(n("failed"))} could not be sent. Approve it again later to retry only those.`);
      if (n("unclear")) parts.push(`${people(n("unclear"))} got no clear answer from the email service. You can retry in 10 minutes; nobody will get it twice.`);
      return { ok: !n("failed") && !n("unclear"), text: parts.join(" ") };
    }
    case "approved":
      return { ok: true, text: "Approved. Nothing has been sent yet; it will go out on its date." };
    case "cancelled":
      return { ok: true, text: "Approval cancelled. It won't be sent unless you approve it again." };
    case "not-confirmed":
      return { ok: false, text: "Not approved. Type APPROVE in the box to confirm." };
    case "bad-email":
      return { ok: false, text: "Nothing was sent. Please enter a complete email address." };
    case "busy":
      return { ok: false, text: "That's a lot of tests. Please wait ten minutes and try again." };
    case "error":
      return { ok: false, text: "Something went wrong and sending stopped. The numbers below show who has already been sent it." };
    default:
      return null;
  }
}

const input = "rounded-lg border border-[var(--border)] bg-white/70 px-3 py-2 dark:bg-white/5";

export default async function NewslettersPage({ searchParams }: PageProps<"/admin/newsletters">) {
  const params = await searchParams;
  await requireAdmin("/admin/newsletters");
  const mode = newsletterMode();
  const issues = await Promise.all(NEWSLETTER_ISSUES.map(async (issue) => ({
      issue,
      due: isDue(issue),
      counts: await issueCounts(issue),
      approval: await approvalState(issue),
    })));
  const message = resultMessage(params);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
      <header>
        <p className="font-mono text-xs tracking-[0.2em] text-[var(--highlight)] uppercase">Administrators only</p>
        <h1 className="font-serif text-4xl text-[var(--foreground)]">The Botanical Edit</h1>
        <p className="mt-1 max-w-2xl text-sm text-[var(--muted)]">
          Preview, test and approve each month&rsquo;s newsletter. It goes only to people who asked for them, confirmed their email address and haven&rsquo;t unsubscribed.{" "}
          <Link href="/admin/marketplace" className="underline underline-offset-2 hover:text-[var(--highlight)]">
            Back to the dashboard
          </Link>
        </p>
      </header>

      {mode !== "live" && (
        <p className="rounded-xl border border-[var(--highlight)] bg-[var(--highlight-soft)] p-4 text-sm text-[var(--foreground)]">
          {mode === "practice"
            ? "Practice copy: this uses practice sign-ups, and emails are printed to the log instead of being sent."
            : "Sending is switched off on this copy of the site."}
        </p>
      )}
      {message && (
        <p
          role={message.ok ? "status" : "alert"}
          className={`rounded-xl border p-4 text-sm text-[var(--foreground)] ${message.ok ? "border-[var(--accent)]" : "border-[var(--highlight)] bg-[var(--highlight-soft)]"}`}
        >
          {message.text}
        </p>
      )}

      {issues.map(({ issue, counts, approval, due }) => (
        <section key={issue.slug} aria-labelledby={`issue-${issue.slug}`} className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-5">
            <div>
              <h2 id={`issue-${issue.slug}`} className="font-serif text-2xl text-[var(--foreground)]">{issue.title}</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">Subject: {issue.subject}</p>
              <p className="mt-1 text-sm text-[var(--foreground)]">Sends {eastern(issue.sendAt)}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {due ? "Public on the website." : "Hidden from the public until then. It appears on the website at the same time."}
              </p>
            </div>
            <dl className="grid grid-cols-3 gap-3 text-sm">
              {[
                ["Subscribers", counts.subscribers],
                ["Already sent", counts.sent],
                ["Still to send", counts.waiting],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
                  <dt className="order-2 text-xs text-[var(--muted)]">{label}</dt>
                  <dd className="order-1 font-serif text-3xl text-[var(--foreground)]">{value}</dd>
                </div>
              ))}
            </dl>
            {counts.lastSentAt && (
              <p className="text-sm text-[var(--muted)]">
                Last sent {eastern(counts.lastSentAt)}.
              </p>
            )}
            {counts.unclear > 0 && (
              <p className="text-sm text-[var(--muted)]">{people(counts.unclear)} still in progress, or with no clear answer from the email service.</p>
            )}

            <form action={sendTest} className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-5">
              <h3 className="font-serif text-xl text-[var(--foreground)]">1. Send yourself a test</h3>
              <input type="hidden" name="issue" value={issue.slug} />
              <label className="flex flex-col gap-1 text-sm">
                Your email address
                <input type="email" name="email" required autoComplete="email" className={input} />
              </label>
              <SubmitButton busy="Sending…" className="self-start rounded-full border border-[var(--highlight)] px-5 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--highlight-soft)]">
                Send test
              </SubmitButton>
            </form>

            <div className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-5">
              <h3 className="font-serif text-xl text-[var(--foreground)]">2. Approve it for subscribers</h3>
              {approval === "approved" && !due ? (
                <>
                  <p className="text-sm text-[var(--foreground)]">
                    Approved. It will go out by itself on {eastern(issue.sendAt)}, to everyone subscribed at that moment.
                  </p>
                  <form action={cancel}>
                    <input type="hidden" name="issue" value={issue.slug} />
                    <SubmitButton busy="Cancelling…" className="rounded-full border border-[var(--border)] px-5 py-2 text-sm hover:border-[var(--highlight)]">
                      Cancel approval
                    </SubmitButton>
                  </form>
                </>
              ) : due && counts.waiting === 0 ? (
                <p className="text-sm text-[var(--muted)]">There is nobody left to send this issue to right now.</p>
              ) : (
                <form action={approve} className="flex flex-col gap-3">
                  {approval === "changed" && (
                    <p className="text-sm text-[var(--foreground)]">The newsletter was edited after you approved it, so it needs your approval again.</p>
                  )}
                  <p className="text-sm text-[var(--muted)]">
                    {due
                      ? `This emails ${people(counts.waiting)} straight away and can\u2019t be undone. Large lists go out 40 at a time.`
                      : `Nothing is sent now. Once approved, it goes out by itself on ${eastern(issue.sendAt)}. You can cancel any time before then.`}
                  </p>
                  <input type="hidden" name="issue" value={issue.slug} />
                  <label className="flex flex-col gap-1 text-sm">
                    Type APPROVE to confirm
                    <input type="text" name="confirm" required autoComplete="off" className={input} />
                  </label>
                  <SubmitButton busy="Please wait…" className="self-start rounded-full bg-[var(--highlight)] px-5 py-2 text-sm font-medium text-[#fbf6e8] hover:opacity-90">
                    {due ? `Approve and send to ${people(counts.waiting)}` : "Approve"}
                  </SubmitButton>
                </form>
              )}
            </div>
          </div>

          <iframe
            src={`/admin/newsletters/preview?issue=${issue.slug}`}
            title={`Preview of ${issue.title}`}
            sandbox=""
            className="h-[80vh] w-full rounded-xl border border-[var(--border)] bg-white"
          />
        </section>
      ))}
    </main>
  );
}
