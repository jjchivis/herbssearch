"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Sprig } from "@/components/herbal-kitchen/sprig";
import { elapsedSince, getAttribution, postJson, trackEvent } from "@/lib/waitlist/client";
import { NEWSLETTER_CONSENT_TEXT } from "@/lib/waitlist/options";

// General newsletter sign-up (marketing email only, separate from the
// marketplace waitlist). Shown in the site footer and in educational sections.
// Signing up sends a confirmation email; nothing else is sent until the
// address is confirmed.

type Source = "footer" | "herbal-kitchen" | "about";

/**
 * No footer copy on pages that show their own panel, on the pages reached from
 * email links (an unsubscribe page shouldn't ask you to subscribe) or on admin pages.
 */
const NO_FOOTER_SIGNUP = ["/herbal-kitchen", "/about", "/email", "/admin"];

export function FooterNewsletter() {
  const pathname = usePathname();
  if (NO_FOOTER_SIGNUP.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;
  return <NewsletterSignup source="footer" />;
}

export function NewsletterSignup({ source }: { source: Source }) {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const shownAt = useRef(0);

  useEffect(() => {
    shownAt.current = performance.now();
  }, []);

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
    const result = await postJson("/api/subscribe", {
      kind: "newsletter",
      email,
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
    trackEvent("newsletter_signup_completed", { source }, source);
    setStatus("done");
  }

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="relative overflow-clip rounded-2xl bg-[var(--band)] px-6 py-10 text-[var(--on-band)] sm:px-10"
    >
      <Sprig className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 text-[var(--on-band-soft)] opacity-25" />
      <Sprig flip className="pointer-events-none absolute -bottom-10 -left-8 h-36 w-36 text-[var(--on-band-soft)] opacity-15" />
      <div className="relative grid gap-6 md:grid-cols-[1fr_minmax(0,26rem)] md:items-center md:gap-10">
        <div className="flex flex-col gap-2">
          <h2 id={`${id}-title`} className="font-serif text-3xl leading-tight sm:text-4xl">
            Rooted in Knowledge. <em className="italic text-[#e8c9a0]">Growing Together.</em>
          </h2>
          <p className="max-w-xl text-[15px] leading-relaxed text-[var(--on-band-soft)]">
            Join the Herbs Search community for botanical discoveries, herbal research, seasonal recipes, home
            apothecary inspiration and marketplace updates.
          </p>
        </div>

        {status === "done" ? (
          <div role="status" aria-live="polite" className="flex flex-col gap-1">
            <p className="font-serif text-2xl">Almost there — please check your inbox.</p>
            <p className="text-sm leading-relaxed text-[var(--on-band-soft)]">
              We&rsquo;ve sent a confirmation link. Your subscription starts once you confirm your email address.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
            <label htmlFor={`${id}-email`} className="text-sm font-medium">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                maxLength={254}
                aria-invalid={error ? true : undefined}
                aria-describedby={`${id}-consent${error ? ` ${id}-error` : ""}`}
                className="min-w-0 flex-1 rounded-full border border-[var(--on-band-soft)] bg-[rgba(241,233,212,0.08)] px-5 py-3 text-sm text-[var(--on-band)] outline-none placeholder:text-[var(--on-band-soft)] focus:border-[#e8c9a0] focus:ring-2 focus:ring-[#e8c9a0]/30"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-full bg-[#ab5030] px-7 py-3 text-sm font-medium text-[#fbf6e8] transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c9a0] disabled:opacity-60"
              >
                {status === "sending" ? "Subscribing…" : "Subscribe"}
              </button>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-px w-px overflow-hidden opacity-0 [clip-path:inset(50%)]">
              <label>
                Website
                <input name="website" type="text" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {error && (
              <p id={`${id}-error`} role="alert" className="text-sm font-medium text-[#f0b878]">
                {error}
              </p>
            )}
            <p id={`${id}-consent`} className="text-xs leading-relaxed text-[var(--on-band-soft)]">
              {NEWSLETTER_CONSENT_TEXT}{" "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-[var(--on-band)]">
                Privacy Policy
              </Link>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
