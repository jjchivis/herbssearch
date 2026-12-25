import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/waitlist/admin-auth";
import { PRESETS, parseRange } from "@/lib/waitlist/range";
import { dashboardStats, writeIns, type Grain } from "@/lib/waitlist/stats";
import { BarChart, LineChart, RankedBars } from "@/components/marketplace/admin-charts";
import { adminSignOut } from "../actions";

export const metadata: Metadata = { title: "Marketplace waitlist dashboard", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const pct = (v: number | null) => (v === null ? "—" : `${Math.round(v * 100)}%`);
const num = (v: number) => v.toLocaleString("en-US");

function bucketLabel(d: Date, grain: Grain) {
  const opts: Intl.DateTimeFormatOptions =
    grain === "month" ? { month: "short", year: "numeric", timeZone: "UTC" } : { month: "short", day: "numeric", timeZone: "UTC" };
  const label = d.toLocaleDateString("en-US", opts);
  return grain === "week" ? `Week of ${label}` : label;
}

function Card({ title, note, children, className = "" }: { title: string; note?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-5 ${className}`}>
      <div>
        <h2 className="font-serif text-xl text-[var(--foreground)]">{title}</h2>
        {note && <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted)]">{note}</p>}
      </div>
      {children}
    </section>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
      <dt className="order-2 font-mono text-[11px] tracking-wide text-[var(--muted)] uppercase">{label}</dt>
      <dd className="order-1 font-serif text-3xl text-[var(--foreground)]">{value}</dd>
      <p className="order-3 text-xs leading-snug text-[var(--muted)]">{note}</p>
    </div>
  );
}

export default async function MarketplaceDashboard({ searchParams }: PageProps<"/admin/marketplace">) {
  const params = await searchParams;
  await requireAdmin("/admin/marketplace");
  const { range, grain, fromDay, toDay, preset } = parseRange(params);
  const [stats, notes] = await Promise.all([dashboardStats(range, grain), writeIns(range)]);
  const { totals, period, answers, acquisition } = stats;

  const query = (extra: Record<string, string>) => {
    const q = new URLSearchParams({ from: fromDay, to: toDay, grain, ...extra });
    if (extra.preset) {
      q.delete("from");
      q.delete("to");
    }
    return `?${q.toString()}`;
  };
  const exportQuery = `from=${fromDay}&to=${toDay}`;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-[var(--highlight)] uppercase">Administrators only</p>
          <h1 className="font-serif text-4xl text-[var(--foreground)]">Marketplace prelaunch dashboard</h1>
          <p className="mt-1 max-w-2xl text-sm text-[var(--muted)]">
            Sign-ups and survey answers only. The marketplace is not open: there are no orders, purchases or revenue,
            and none of these figures should be presented as sales.
          </p>
        </div>
        <div className="flex items-center gap-5 text-sm">
          <Link href="/admin/newsletters" className="text-[var(--foreground)] underline underline-offset-2 hover:text-[var(--highlight)]">
            The Botanical Edit
          </Link>
          <form action={adminSignOut}>
            <button type="submit" className="text-[var(--muted)] underline underline-offset-2 hover:text-[var(--highlight)]">
              Sign out
            </button>
          </form>
        </div>
      </header>

      {/* FILTERS: one row above everything they control. */}
      <form method="GET" className="flex flex-wrap items-end gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 text-sm">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Quick date ranges">
          {PRESETS.map((p) => (
            <Link
              key={p.key}
              href={query({ preset: p.key })}
              aria-current={preset === p.key ? "true" : undefined}
              className={`rounded-full border px-3 py-1.5 ${preset === p.key ? "border-[var(--highlight)] bg-[var(--highlight-soft)] text-[var(--foreground)]" : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--highlight)]"}`}
            >
              {p.label}
            </Link>
          ))}
        </div>
        <label className="flex flex-col gap-1">
          <span className="text-xs text-[var(--muted)]">From</span>
          <input type="date" name="from" defaultValue={fromDay} className="rounded-lg border border-[var(--border)] bg-white/70 px-2 py-1.5 dark:bg-white/5" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs text-[var(--muted)]">To</span>
          <input type="date" name="to" defaultValue={toDay} className="rounded-lg border border-[var(--border)] bg-white/70 px-2 py-1.5 dark:bg-white/5" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs text-[var(--muted)]">Group by</span>
          <select name="grain" defaultValue={grain} className="rounded-lg border border-[var(--border)] bg-white/70 px-2 py-1.5 dark:bg-white/5">
            <option value="day">Day</option>
            <option value="week">Week</option>
            <option value="month">Month</option>
          </select>
        </label>
        <button type="submit" className="rounded-full bg-[var(--highlight)] px-5 py-2 font-medium text-[#fbf6e8] hover:opacity-90">
          Apply
        </button>
        <div className="ml-auto flex flex-wrap gap-2">
          <a href={`/admin/marketplace/export/subscribers?${exportQuery}`} className="rounded-full border border-[var(--border)] px-4 py-2 hover:border-[var(--highlight)]">
            Export subscribers (CSV)
          </a>
          <a href={`/admin/marketplace/export/survey?${exportQuery}`} className="rounded-full border border-[var(--border)] px-4 py-2 hover:border-[var(--highlight)]">
            Export survey (CSV)
          </a>
        </div>
      </form>

      {/* ALL-TIME TOTALS */}
      <section aria-labelledby="totals-title" className="flex flex-col gap-3">
        <h2 id="totals-title" className="font-mono text-xs tracking-[0.16em] text-[var(--muted)] uppercase">All time</h2>
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="Waitlist registrations" value={num(totals.waitlistAllTime)} note="Everyone who has ever joined the waitlist, confirmed or not." />
          <Stat label="Confirmed waitlist" value={num(totals.waitlistConfirmed)} note="Confirmed their email and still want the launch notice." />
          <Stat label="Unconfirmed waitlist" value={num(totals.waitlistUnconfirmed)} note="Signed up but haven't clicked the confirmation link. Not emailed." />
          <Stat label="Newsletter subscribers" value={num(totals.newsletterConfirmed)} note={`Confirmed and opted in to marketing email. ${num(totals.newsletterUnconfirmed)} more awaiting confirmation.`} />
          <Stat label="Confirmed subscribers" value={num(totals.confirmedAny)} note="Confirmed addresses on any list, not unsubscribed." />
          <Stat label="Unsubscribed" value={num(totals.unsubscribed)} note="Turned off all email. Kept only so they're never emailed again." />
        </dl>
      </section>

      {/* SELECTED PERIOD */}
      <section aria-labelledby="period-title" className="flex flex-col gap-3">
        <h2 id="period-title" className="font-mono text-xs tracking-[0.16em] text-[var(--muted)] uppercase">
          {fromDay} to {toDay}
        </h2>
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="New waitlist sign-ups" value={num(period.waitlist)} note={`${num(period.waitlistConfirmed)} confirmed (${pct(period.confirmationRate)}).`} />
          <Stat label="Newsletter-only sign-ups" value={num(period.newsletterOnly)} note="Subscribed to the newsletter without joining the waitlist." />
          <Stat label="Survey participation" value={pct(period.participationRate)} note="Of waitlist sign-ups in this period, the share who also answered the survey." />
          <Stat label="Survey completion" value={pct(period.completionRate)} note={`${num(period.startsCompleted)} of ${num(period.starts)} people who started the survey submitted it.`} />
        </dl>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="New waitlist registrations" note={`Per ${grain}, by sign-up date. Hover a bar for its number.`}>
          <BarChart
            title={`New waitlist registrations per ${grain}`}
            unit="waitlist sign-ups"
            points={stats.series.map((s) => ({ label: bucketLabel(s.bucket, grain), short: bucketLabel(s.bucket, grain).replace("Week of ", ""), value: s.waitlist }))}
          />
          <details className="text-sm">
            <summary className="cursor-pointer text-[var(--muted)]">Show as a table</summary>
            <table className="mt-2 w-full text-left">
              <thead>
                <tr className="text-xs text-[var(--muted)]">
                  <th scope="col" className="py-1 font-normal">Period</th>
                  <th scope="col" className="py-1 text-right font-normal">Waitlist</th>
                  <th scope="col" className="py-1 text-right font-normal">Newsletter only</th>
                </tr>
              </thead>
              <tbody className="font-mono text-xs tabular-nums">
                {stats.series.map((s) => (
                  <tr key={s.bucket.toISOString()} className="border-t border-[var(--border)]">
                    <td className="py-1">{bucketLabel(s.bucket, grain)}</td>
                    <td className="py-1 text-right">{s.waitlist}</td>
                    <td className="py-1 text-right">{s.newsletter}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </Card>

        <Card title="Waitlist growth" note="Running total of everyone who has joined the waitlist, at the end of each day.">
          <LineChart
            title="Running total of waitlist registrations"
            unit="total waitlist registrations"
            points={stats.growth.map((g) => ({ label: bucketLabel(g.day, "day"), short: bucketLabel(g.day, "day"), value: g.total }))}
          />
        </Card>
      </div>

      <h2 className="font-serif text-2xl text-[var(--foreground)]">
        Survey answers <span className="text-base text-[var(--muted)]">({num(period.responses)} responses in this period)</span>
      </h2>
      <p className="-mt-6 text-xs text-[var(--muted)]">
        Percentages are the share of survey respondents in the period who chose each answer. Multiple-choice questions
        add up to more than 100%.
      </p>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Most requested herbs">
          <RankedBars rows={answers.botanicals} caption="Most requested herbs" />
        </Card>
        <Card title="Most popular product categories">
          <RankedBars rows={answers.categories} caption="Most popular product categories" />
        </Card>
        <Card title="Purchasing priorities" note="Each respondent could choose up to three.">
          <RankedBars rows={answers.priorities} caption="Purchasing priorities" />
        </Card>
        <Card title="Reasonable price for a 2 oz pouch of loose dried herbs">
          <RankedBars rows={answers.price} caption="Preferred price ranges" />
        </Card>
        <Card title="How often they buy herbal products">
          <RankedBars rows={answers.frequency} caption="Purchase frequency" />
        </Card>
        <Card title="Where they buy herbal products now">
          <RankedBars rows={answers.channels} caption="Current purchasing channels" />
        </Card>
      </div>

      <h2 className="font-serif text-2xl text-[var(--foreground)]">Where sign-ups come from</h2>
      <div className="grid gap-5 lg:grid-cols-3">
        <Card title="Sign-up form" note="The page or form people used, for sign-ups in this period.">
          <RankedBars rows={acquisition.sources.map((r) => ({ label: r.value, count: r.count }))} caption="Sign-ups by form" showShare={false} />
        </Card>
        <Card title="Campaign source (utm_source)" note="From links tagged with utm_source.">
          <RankedBars rows={acquisition.utm.map((r) => ({ label: r.value, count: r.count }))} caption="Sign-ups by campaign source" showShare={false} />
        </Card>
        <Card title="Referring website" note="The site visitors came from at the start of their visit.">
          <RankedBars rows={acquisition.referrers.map((r) => ({ label: r.value, count: r.count }))} caption="Sign-ups by referring website" showShare={false} />
        </Card>
      </div>

      <Card title="Write-in answers" note="The newest 50 “Other” answers in this period, without any contact details.">
        {notes.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">No write-in answers in this period.</p>
        ) : (
          <ul className="flex flex-col divide-y divide-[var(--border)] text-sm">
            {notes.map((n, i) => (
              <li key={i} className="py-2">
                <span className="font-mono text-xs text-[var(--muted)]">{n.createdAt.toISOString().slice(0, 10)}</span>
                {n.productOther && <span className="ml-3">Products: {n.productOther}</span>}
                {n.botanicalsOther && <span className="ml-3">Botanicals: {n.botanicalsOther}</span>}
                {n.channelsOther && <span className="ml-3">Shops: {n.channelsOther}</span>}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </main>
  );
}
