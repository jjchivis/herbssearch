import type { Grain, Range } from "./stats";

// Date-range filter for the admin dashboard and exports. Dates are whole UTC
// days; "to" is inclusive in the URL and exclusive internally.

const DAY = 86_400_000;
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

export const PRESETS = [
  { key: "7d", label: "Last 7 days", days: 7 },
  { key: "30d", label: "Last 30 days", days: 30 },
  { key: "90d", label: "Last 90 days", days: 90 },
  { key: "12m", label: "Last 12 months", days: 365 },
  { key: "all", label: "All time", days: null },
] as const;

/** The day the waitlist went in. "All time" starts here. */
export const FIRST_DAY = "2026-12-01";

export function isoDay(date: Date) {
  return date.toISOString().slice(0, 10);
}

function parseDay(raw: unknown): Date | null {
  if (typeof raw !== "string" || !ISO_DAY.test(raw)) return null;
  const d = new Date(`${raw}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function parseRange(params: Record<string, string | string[] | undefined>): {
  range: Range;
  grain: Grain;
  fromDay: string;
  toDay: string;
  preset: string | null;
} {
  const today = new Date(`${isoDay(new Date())}T00:00:00Z`);
  const preset = PRESETS.find((p) => p.key === params.preset) ?? null;
  let from = parseDay(params.from);
  let to = parseDay(params.to);

  if (preset || !from || !to) {
    const p = preset ?? PRESETS[1];
    to = today;
    from = p.days === null ? parseDay(FIRST_DAY)! : new Date(today.getTime() - (p.days - 1) * DAY);
  }
  if (from > to) [from, to] = [to, from];
  // Keep a single page to about two years of days.
  if (to.getTime() - from.getTime() > 731 * DAY) from = new Date(to.getTime() - 731 * DAY);

  const grain: Grain = params.grain === "week" || params.grain === "month" ? params.grain : "day";
  return {
    range: { from, to: new Date(to.getTime() + DAY) },
    grain,
    fromDay: isoDay(from),
    toDay: isoDay(to),
    preset: preset?.key ?? (params.from || params.to ? null : "30d"),
  };
}
