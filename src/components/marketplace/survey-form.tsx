"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { elapsedSince, postJson, trackEvent } from "@/lib/waitlist/client";
import {
  BOTANICALS,
  CHANNELS,
  MAX_PRIORITIES,
  MAX_WRITE_IN,
  PRICE_RANGES,
  PRIORITIES,
  PRODUCT_CATEGORIES,
  PURCHASE_FREQUENCIES,
  type Choice,
} from "@/lib/waitlist/options";

type Multi = "productCategories" | "botanicals" | "priorities" | "channels";
type Single = "purchaseFrequency" | "priceRange";

const chip =
  "flex h-full cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[15px] leading-snug text-[var(--foreground)] transition " +
  "hover:border-[var(--highlight)] peer-checked:border-[var(--highlight)] peer-checked:bg-[var(--highlight-soft)] " +
  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--highlight)] " +
  "peer-disabled:cursor-not-allowed peer-disabled:opacity-45";

function Question({ number, title, hint, children }: { number: number; title: string; hint?: string; children: ReactNode }) {
  return (
    <div className="border-t border-[var(--border)] pt-8 first:border-t-0 first:pt-0">
      <fieldset className="flex min-w-0 flex-col gap-4">
        <legend className="mb-3 flex flex-col gap-1">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--highlight)]">Question {number} of 6</span>
          <span className="font-serif text-2xl leading-snug text-[var(--foreground)] sm:text-[1.7rem]">{title}</span>
          {hint && <span className="text-sm text-[var(--muted)]">{hint}</span>}
        </legend>
        {children}
      </fieldset>
    </div>
  );
}

function WriteIn({ id, name, label, value, onChange }: { id: string; name: string; label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-[var(--foreground)]">
        {label} <span className="font-normal text-[var(--muted)]">(optional)</span>
      </label>
      <input
        id={id}
        name={name}
        type="text"
        maxLength={MAX_WRITE_IN}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby="survey-health-note"
        className="w-full rounded-xl border border-[var(--border)] bg-white/70 px-4 py-3 text-[15px] text-[var(--foreground)] outline-none focus:border-[var(--highlight)] focus:ring-2 focus:ring-[var(--highlight)]/25 dark:bg-white/5"
      />
    </div>
  );
}

export function SurveyForm({ refToken }: { refToken: string | null }) {
  const [multi, setMulti] = useState<Record<Multi, string[]>>({
    productCategories: [],
    botanicals: [],
    priorities: [],
    channels: [],
  });
  const [single, setSingle] = useState<Record<Single, string>>({ purchaseFrequency: "", priceRange: "" });
  const [other, setOther] = useState({ productOther: "", botanicalsOther: "", channelsOther: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);
  const startId = useRef<string | null>(null);
  const shownAt = useRef(0);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    shownAt.current = performance.now();
  }, []);
  useEffect(() => {
    if (status === "done") {
      doneRef.current?.focus();
    }
  }, [status]);

  function markStarted() {
    if (started.current) return;
    started.current = true;
    trackEvent("marketplace_survey_started", {}, "survey");
    void postJson("/api/marketplace/survey/start", {}).then((r) => {
      if (typeof r.startId === "string") startId.current = r.startId;
    });
  }

  function toggle(group: Multi, value: string) {
    markStarted();
    setMulti((m) => {
      const has = m[group].includes(value);
      return { ...m, [group]: has ? m[group].filter((v) => v !== value) : [...m[group], value] };
    });
  }

  function choose(group: Single, value: string) {
    markStarted();
    setSingle((s) => ({ ...s, [group]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const answered =
      Object.values(multi).some((v) => v.length > 0) || Object.values(single).some((v) => v !== "");
    if (!answered) {
      setError("Please answer at least one question.");
      return;
    }
    setError(null);
    setStatus("sending");
    const form = new FormData(event.currentTarget);
    const result = await postJson("/api/marketplace/survey", {
      ...multi,
      purchaseFrequency: single.purchaseFrequency || null,
      priceRange: single.priceRange || null,
      ...other,
      ref: refToken,
      startId: startId.current,
      source: refToken ? "email" : "site",
      website: form.get("website"),
      elapsedMs: elapsedSince(shownAt.current),
    });
    if (!result.ok) {
      setError(result.error ?? "Something went wrong. Please try again.");
      setStatus("idle");
      return;
    }
    trackEvent("marketplace_survey_completed", { linked_to_waitlist: result.linked === true }, "survey");
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div role="status" aria-live="polite" className="flex flex-col items-center gap-4 py-8 text-center">
        <span className="text-3xl text-[var(--highlight)]" aria-hidden="true">❦</span>
        <h2 ref={doneRef} tabIndex={-1} className="font-serif text-4xl text-[var(--foreground)] outline-none">
          Thank you for helping Herbs Search grow!
        </h2>
        <p className="max-w-xl text-[17px] leading-relaxed text-[var(--foreground)]/85">
          Your feedback will help us develop a marketplace centered around the needs and interests of our community.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/herbs"
            className="rounded-full bg-[var(--highlight)] px-7 py-3 text-sm font-medium text-[#fbf6e8] transition hover:opacity-90"
          >
            Explore the botanical library
          </Link>
          <Link
            href="/marketplace"
            className="rounded-full border border-[var(--border)] px-7 py-3 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--highlight)] hover:text-[var(--highlight)]"
          >
            Back to the marketplace preview
          </Link>
        </div>
      </div>
    );
  }

  const checkboxGrid = (group: Multi, choices: Choice[], cols = "sm:grid-cols-2", limit?: number) => (
    <div className={`grid grid-cols-1 gap-2.5 ${cols}`}>
      {choices.map((c) => {
        const checked = multi[group].includes(c.value);
        const disabled = !!limit && !checked && multi[group].length >= limit;
        return (
          <label key={c.value} className="relative">
            <input
              type="checkbox"
              name={group}
              value={c.value}
              checked={checked}
              disabled={disabled}
              onChange={() => toggle(group, c.value)}
              className="peer sr-only"
            />
            <span className={chip}>
              <span
                aria-hidden="true"
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${checked ? "border-[var(--highlight)] bg-[var(--highlight)] text-[#fbf6e8]" : "border-[var(--muted)]/60"}`}
              >
                {checked && (
                  <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2.5 6.5l2.5 2.5 4.5-5" />
                  </svg>
                )}
              </span>
              {c.label}
            </span>
          </label>
        );
      })}
    </div>
  );

  const radioGrid = (group: Single, choices: Choice[]) => (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {choices.map((c) => {
        const checked = single[group] === c.value;
        return (
          <label key={c.value} className="relative">
            <input
              type="radio"
              name={group}
              value={c.value}
              checked={checked}
              onChange={() => choose(group, c.value)}
              className="peer sr-only"
            />
            <span className={chip}>
              <span
                aria-hidden="true"
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${checked ? "border-[var(--highlight)]" : "border-[var(--muted)]/60"}`}
              >
                {checked && <span className="h-2 w-2 rounded-full bg-[var(--highlight)]" />}
              </span>
              {c.label}
            </span>
          </label>
        );
      })}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      <Question number={1} title="Which herbal products interest you most?" hint="Choose as many as you like.">
        {checkboxGrid("productCategories", PRODUCT_CATEGORIES)}
        {multi.productCategories.includes("other") && (
          <WriteIn id="survey-product-other" name="productOther" label="Other products" value={other.productOther} onChange={(v) => setOther((o) => ({ ...o, productOther: v }))} />
        )}
      </Question>

      <Question number={2} title="Which botanicals would you most like to see in our marketplace?" hint="Choose as many as you like.">
        {checkboxGrid("botanicals", BOTANICALS, "grid-cols-2 sm:grid-cols-3")}
        {multi.botanicals.includes("other") && (
          <WriteIn id="survey-botanicals-other" name="botanicalsOther" label="Other botanicals" value={other.botanicalsOther} onChange={(v) => setOther((o) => ({ ...o, botanicalsOther: v }))} />
        )}
      </Question>

      <Question number={3} title="How frequently do you purchase herbal products?">
        {radioGrid("purchaseFrequency", PURCHASE_FREQUENCIES)}
      </Question>

      <Question
        number={4}
        title="What matters most when purchasing herbal products?"
        hint={`Choose up to ${MAX_PRIORITIES}. ${multi.priorities.length} of ${MAX_PRIORITIES} chosen.`}
      >
        {checkboxGrid("priorities", PRIORITIES, "sm:grid-cols-2", MAX_PRIORITIES)}
      </Question>

      <Question number={5} title="What price range would you consider reasonable for a two-ounce pouch of loose dried herbs?">
        {radioGrid("priceRange", PRICE_RANGES)}
      </Question>

      <Question number={6} title="Where do you currently purchase herbal products?" hint="Choose as many as you like.">
        {checkboxGrid("channels", CHANNELS)}
        {multi.channels.includes("other") && (
          <WriteIn id="survey-channels-other" name="channelsOther" label="Other places" value={other.channelsOther} onChange={(v) => setOther((o) => ({ ...o, channelsOther: v }))} />
        )}
      </Question>

      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-px w-px overflow-hidden opacity-0 [clip-path:inset(50%)]">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-8">
        <p id="survey-health-note" className="text-sm text-[var(--muted)]">
          Every question is optional. Please don&rsquo;t include health conditions, medications or other medical
          information in your answers.
        </p>
        {error && (
          <p role="alert" className="text-sm font-medium text-[var(--caution)]">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-full bg-[var(--highlight)] px-8 py-3.5 text-sm font-medium text-[#fbf6e8] transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--highlight)] disabled:opacity-60 sm:w-fit"
        >
          {status === "sending" ? "Sending…" : "Submit my answers"}
        </button>
      </div>
    </form>
  );
}
