// Small server-rendered charts for the admin dashboard. One series per chart,
// in the site's forest green, so no colour has to be told apart from another.
// Every bar and point has a hover tooltip, and each chart sits next to a table
// of the same numbers.

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const GRID = "var(--border)";
const MARK = "#4a7a3a";

function niceMax(value: number) {
  if (value <= 4) return 4;
  const pow = 10 ** Math.floor(Math.log10(value));
  const step = [1, 2, 2.5, 5, 10].find((m) => m * pow * 4 >= value)! * pow;
  return step * 4;
}

type Point = { label: string; short: string; value: number };

function Axis({ max, width, height, pad }: { max: number; width: number; height: number; pad: { l: number; b: number; t: number } }) {
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(max * f));
  return (
    <g>
      {ticks.map((t) => {
        const y = pad.t + (height - pad.t - pad.b) * (1 - t / max);
        return (
          <g key={t}>
            <line x1={pad.l} x2={width} y1={y} y2={y} stroke={GRID} strokeWidth={t === 0 ? 1 : 0.6} strokeDasharray={t === 0 ? undefined : "2 3"} />
            <text x={pad.l - 6} y={y + 3.5} textAnchor="end" fontSize="10" fill={MUTED}>
              {t.toLocaleString("en-US")}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Labels along the bottom: at most ~8, evenly spaced, so they never collide. */
function xLabelIndexes(n: number) {
  const step = Math.max(1, Math.ceil(n / 8));
  const picked = new Set(Array.from({ length: n }, (_, i) => i).filter((i) => i % step === 0));
  // Always label the last point; drop the label before it if they'd touch.
  const lastRegular = Math.floor((n - 1) / step) * step;
  if (n - 1 - lastRegular > 0 && n - 1 - lastRegular < Math.max(2, step * 0.6)) picked.delete(lastRegular);
  if (n > 0) picked.add(n - 1);
  return picked;
}

export function BarChart({ points, title, unit }: { points: Point[]; title: string; unit: string }) {
  const width = 640;
  const height = 220;
  const pad = { l: 36, b: 24, t: 10 };
  const max = niceMax(Math.max(0, ...points.map((p) => p.value)));
  const plotW = width - pad.l;
  const slot = plotW / Math.max(points.length, 1);
  const barW = Math.max(2, Math.min(28, slot - 2));
  const labels = xLabelIndexes(points.length);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={title} className="h-auto w-full">
      <Axis max={max} width={width} height={height} pad={pad} />
      {points.map((p, i) => {
        const x = pad.l + slot * i + (slot - barW) / 2;
        const h = ((height - pad.t - pad.b) * p.value) / max;
        return (
          <g key={p.label}>
            {/* Hit area is the whole column, bigger than the bar. */}
            <rect x={pad.l + slot * i} y={pad.t} width={slot} height={height - pad.t - pad.b} fill="transparent">
              <title>{`${p.label}: ${p.value.toLocaleString("en-US")} ${unit}`}</title>
            </rect>
            {p.value > 0 && (
              <path
                d={`M${x},${height - pad.b} v${-(h - Math.min(4, h, barW / 2))} q0,${-Math.min(4, h, barW / 2)} ${Math.min(4, barW / 2)},${-Math.min(4, h, barW / 2)} h${barW - 2 * Math.min(4, barW / 2)} q${Math.min(4, barW / 2)},0 ${Math.min(4, barW / 2)},${Math.min(4, h, barW / 2)} v${h - Math.min(4, h, barW / 2)} z`}
                fill={MARK}
                pointerEvents="none"
              />
            )}
            {labels.has(i) && (
              <text x={pad.l + slot * i + slot / 2} y={height - 8} textAnchor="middle" fontSize="10" fill={MUTED}>
                {p.short}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function LineChart({ points, title, unit }: { points: Point[]; title: string; unit: string }) {
  const width = 640;
  const height = 220;
  const pad = { l: 36, b: 24, t: 10 };
  const max = niceMax(Math.max(0, ...points.map((p) => p.value)));
  const plotW = width - pad.l - 8;
  const x = (i: number) => pad.l + (points.length > 1 ? (plotW * i) / (points.length - 1) : plotW / 2);
  const y = (v: number) => pad.t + (height - pad.t - pad.b) * (1 - v / max);
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const labels = xLabelIndexes(points.length);
  const last = points[points.length - 1];
  const slot = plotW / Math.max(points.length - 1, 1);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={title} className="h-auto w-full">
      <Axis max={max} width={width} height={height} pad={pad} />
      <path d={d} fill="none" stroke={MARK} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {last && (
        <>
          <circle cx={x(points.length - 1)} cy={y(last.value)} r="4.5" fill={MARK} stroke="var(--background)" strokeWidth="2" />
          <text x={x(points.length - 1) - 8} y={y(last.value) - 9} textAnchor="end" fontSize="11" fontWeight="600" fill={INK}>
            {last.value.toLocaleString("en-US")}
          </text>
        </>
      )}
      {points.map((p, i) => (
        <g key={p.label}>
          <rect x={x(i) - slot / 2} y={pad.t} width={slot} height={height - pad.t - pad.b} fill="transparent">
            <title>{`${p.label}: ${p.value.toLocaleString("en-US")} ${unit}`}</title>
          </rect>
          {labels.has(i) && (
            <text x={x(i)} y={height - 8} textAnchor="middle" fontSize="10" fill={MUTED}>
              {p.short}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

/** Ranked answers as a table with an inline bar in each row. */
export function RankedBars({
  rows,
  caption,
  showShare = true,
}: {
  rows: { label: string; count: number; share?: number }[];
  caption: string;
  showShare?: boolean;
}) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <table className="w-full border-collapse text-sm">
      <caption className="sr-only">{caption}</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Answer</th>
          <th scope="col">Count</th>
          {showShare && <th scope="col">Share of respondents</th>}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className="align-middle" title={`${r.label}: ${r.count}`}>
            <th scope="row" className="w-[42%] py-1.5 pr-3 text-left font-normal text-[var(--foreground)]">
              {r.label}
            </th>
            <td className="py-1.5">
              <div className="flex items-center gap-2">
                <div className="h-2.5 flex-1 rounded-r-[4px]" style={{ background: "rgba(74,122,58,0.12)" }}>
                  <div className="h-2.5 rounded-r-[4px]" style={{ width: `${(r.count / max) * 100}%`, background: MARK }} />
                </div>
                <span className="w-10 text-right font-mono text-xs tabular-nums text-[var(--foreground)]">{r.count}</span>
                {showShare && (
                  <span className="w-11 text-right font-mono text-xs tabular-nums text-[var(--muted)]">
                    {Math.round((r.share ?? 0) * 100)}%
                  </span>
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
