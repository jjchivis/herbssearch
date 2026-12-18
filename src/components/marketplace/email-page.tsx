import type { ReactNode } from "react";
import { Sprig } from "@/components/herbal-kitchen/sprig";

// Shared frame for the small pages people reach from email links
// (confirm, preferences). Centered parchment card with botanical accents.
export function EmailPage({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <main className="relative flex flex-1 flex-col items-center overflow-hidden px-6 py-16 sm:py-24">
      <Sprig className="pointer-events-none absolute -left-10 top-10 h-40 w-40 text-[var(--accent)] opacity-25 sm:h-56 sm:w-56" />
      <Sprig flip className="pointer-events-none absolute -right-10 top-10 h-40 w-40 text-[var(--accent)] opacity-25 sm:h-56 sm:w-56" />
      <div className="relative flex w-full max-w-xl flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-8 text-center shadow-[0_12px_32px_-18px_rgba(31,54,22,0.35)] sm:p-10">
        <p className="font-mono text-xs tracking-[0.2em] text-[var(--highlight)] uppercase">{eyebrow}</p>
        <h1 className="font-serif text-4xl leading-tight text-[var(--foreground)]">{title}</h1>
        {children}
      </div>
    </main>
  );
}

export const primaryButton =
  "inline-block rounded-full bg-[var(--highlight)] px-7 py-3 text-sm font-medium text-[#fbf6e8] transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--highlight)]";
export const secondaryButton =
  "inline-block rounded-full border border-[var(--border)] px-7 py-3 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--highlight)] hover:text-[var(--highlight)]";
