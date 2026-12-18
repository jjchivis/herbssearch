"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { elapsedSince, getAttribution, postJson, trackEvent } from "@/lib/waitlist/client";
import { MARKETING_CONSENT_TEXT } from "@/lib/waitlist/options";

const inputClass =
  "w-full rounded-full border border-[var(--border)] bg-white/70 px-5 py-3 text-[15px] text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--highlight)] focus:ring-2 focus:ring-[var(--highlight)]/25 dark:bg-white/5";

export function WaitlistForm({ source }: { source: "marketplace" | "homepage" }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const shownAt = useRef(0);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    shownAt.current = performance.now();
  }, []);
  useEffect(() => {
    if (status === "done") successRef.current?.focus();
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    if (!email) {
      setError("Please enter your email address.");
      return;
    }
    setError(null);
    setStatus("sending");

    const marketing = form.get("marketing") === "on";
    const result = await postJson("/api/subscribe", {
      kind: "waitlist",
      email,
      firstName: form.get("firstName"),
      marketing,
      source,
      website: form.get("website"),
      elapsedMs: elapsedSince(shownAt.current),
      ...getAttribution(),
    });

    if (!result.ok) {
      setError(result.error ?? "Something went wrong. Please try again.");
      setStatus("idle");
      return;
    }
    trackEvent("waitlist_signup_completed", { source, marketing_opt_in: marketing }, source);
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-start gap-3" role="status" aria-live="polite">
        <h3 ref={successRef} tabIndex={-1} className="font-serif text-3xl text-[var(--foreground)] outline-none">
          Welcome to the Herbs Search community!
        </h3>
        <p className="text-[16px] leading-relaxed text-[var(--foreground)]/85">
          You&rsquo;re on the waitlist. We&rsquo;ll notify you when our marketplace opens.
        </p>
        <p className="text-[15px] leading-relaxed text-[var(--muted)]">
          Please check your inbox and confirm your email address so we can reach you.
        </p>
        <p className="text-[16px] leading-relaxed text-[var(--foreground)]/85">
          Help us create a collection you&rsquo;ll love by completing our optional one-minute survey.
        </p>
        <Link
          href="/marketplace/survey"
          className="mt-1 rounded-full bg-[var(--highlight)] px-7 py-3 text-sm font-medium text-[#fbf6e8] transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--highlight)]"
        >
          Take the Survey
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4" aria-describedby="waitlist-privacy">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${source}-first-name`} className="text-sm font-medium text-[var(--foreground)]">
            First name <span className="font-normal text-[var(--muted)]">(optional)</span>
          </label>
          <input
            id={`${source}-first-name`}
            name="firstName"
            type="text"
            autoComplete="given-name"
            maxLength={60}
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${source}-email`} className="text-sm font-medium text-[var(--foreground)]">
            Email address <span className="font-normal text-[var(--muted)]">(required)</span>
          </label>
          <input
            id={`${source}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            maxLength={254}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${source}-error` : undefined}
            className={inputClass}
          />
        </div>
      </div>

      {/* Hidden from people; bots that fill every field give themselves away. */}
      <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-px w-px overflow-hidden opacity-0 [clip-path:inset(50%)]">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-snug text-[var(--foreground)]/85">
        <input
          type="checkbox"
          name="marketing"
          className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--highlight)]"
        />
        <span>{MARKETING_CONSENT_TEXT}</span>
      </label>

      {error && (
        <p id={`${source}-error`} role="alert" className="text-sm font-medium text-[var(--caution)]">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <button
          type="submit"
          disabled={status === "sending"}
          className="shrink-0 whitespace-nowrap rounded-full bg-[var(--highlight)] px-8 py-3 text-sm font-medium text-[#fbf6e8] transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--highlight)] disabled:opacity-60"
        >
          {status === "sending" ? "Joining…" : "Join the Waitlist"}
        </button>
        <p id="waitlist-privacy" className="text-xs leading-relaxed text-[var(--muted)]">
          We respect your privacy. Your information will not be sold, and you may unsubscribe at any time.{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-[var(--highlight)]">
            Privacy Policy
          </Link>
        </p>
      </div>
    </form>
  );
}
