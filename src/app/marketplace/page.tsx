import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { HerbImage } from "@/components/herb-image";
import { Sprig } from "@/components/herbal-kitchen/sprig";
import { TrackOnView, WaitlistCtaLink } from "@/components/marketplace/track";
import { WaitlistForm } from "@/components/marketplace/waitlist-form";
import { DEFAULT_OG_IMAGE } from "@/lib/og-image";

const TITLE = "Herbs Search Marketplace — Coming Soon";
const DESCRIPTION =
  "The Herbs Search Marketplace is being developed to connect botanical education with quality herbal products. Join the waitlist to hear when it opens.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/marketplace" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/marketplace", type: "website", images: [DEFAULT_OG_IMAGE] },
};

// Planned categories only: nothing here is for sale, in stock, tested or
// certified. The pictures are botanical illustrations from the library, not
// product photos.
const PLANNED_CATEGORIES = [
  { name: "Loose dried herbs", image: "/herbs/chamomile.jpg", herb: "chamomile" },
  { name: "Herbal teas and tea blends", image: "/herbs/peppermint.jpg", herb: "peppermint" },
  { name: "Botanical powders", image: "/herbs/turmeric.jpg", herb: "turmeric" },
  { name: "Home apothecary supplies", image: "/herbs/lavender.jpg", herb: "lavender" },
  { name: "Herbal wellness kits", image: "/herbs/ginger.jpg", herb: "ginger" },
  { name: "Specialty botanicals", image: "/herbs/ashwagandha.jpg", herb: "ashwagandha" },
];

export default function MarketplacePage() {
  return (
    <main className="flex flex-1 flex-col">
      <TrackOnView event="marketplace_page_view" />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[var(--band)]">
        <Image
          src="/brand/marketplace-apothecary.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(23,40,15,0.72) 0%, rgba(23,40,15,0.86) 55%, var(--band) 100%), radial-gradient(60% 50% at 50% 0%, rgba(171,80,48,0.18), transparent 70%)",
          }}
        />
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 px-6 py-24 text-center sm:py-32">
          <p className="rounded-full border border-[rgba(232,201,160,0.45)] px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.28em] text-[#e8c9a0] uppercase">
            Coming soon · The Herbs Search Marketplace
          </p>
          <h1 className="font-serif text-5xl leading-[1.05] text-[var(--on-band)] sm:text-7xl">
            Nature&rsquo;s Wisdom. <em className="italic text-[#e8c9a0]">Thoughtfully Sourced.</em>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-[var(--on-band-soft)]">
            The Herbs Search Marketplace is being developed to connect botanical education with quality herbal products.
            From traditional dried botanicals to thoughtfully crafted tea blends, our goal is to make exploring the world
            of herbs more accessible, transparent and convenient.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <WaitlistCtaLink
              href="#waitlist"
              location="marketplace-hero"
              className="rounded-full bg-[#ab5030] px-8 py-3.5 text-sm font-medium text-[#fbf6e8] transition hover:opacity-90"
            >
              Join the Marketplace Waitlist
            </WaitlistCtaLink>
            <Link
              href="/marketplace/survey"
              className="rounded-full border border-[var(--on-band-soft)] px-8 py-3.5 text-sm font-medium text-[var(--on-band)] transition hover:border-[#e8c9a0] hover:text-[#e8c9a0]"
            >
              Help Shape Our Collection
            </Link>
          </div>
        </div>
        <p className="absolute right-4 bottom-3 font-mono text-[10px] tracking-wide text-[var(--on-band-soft)]/70">
          Illustration
        </p>
      </section>

      <div className="mx-auto w-full max-w-5xl px-6 pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Marketplace" }]} />
      </div>

      {/* PLANNED CATEGORIES */}
      <section aria-labelledby="planned-title">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-14 sm:py-16">
          <div className="flex flex-col items-center gap-3 text-center">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--highlight)] uppercase">What we&rsquo;re planning</p>
            <h2 id="planned-title" className="font-serif text-4xl text-[var(--foreground)]">
              Anticipated product categories
            </h2>
            <div className="flex items-center gap-3 text-[var(--border)]" aria-hidden="true">
              <span className="h-px w-16 bg-current" />
              <span className="text-[var(--highlight)]">❦</span>
              <span className="h-px w-16 bg-current" />
            </div>
            <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
              These are the kinds of products we plan to offer. The marketplace isn&rsquo;t open yet: nothing is
              available to buy, and no products have been selected, tested or certified.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLANNED_CATEGORIES.map((c) => (
              <li
                key={c.name}
                className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
              >
                <HerbImage
                  src={c.image}
                  alt={`Botanical illustration of ${c.herb}`}
                  className="aspect-[3/2] w-full"
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                />
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-xl text-[var(--foreground)]">{c.name}</h3>
                  <span className="shrink-0 rounded-full bg-[var(--highlight-soft)] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[var(--highlight)] uppercase">
                    Planned
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-center text-xs text-[var(--muted)]">
            Pictures are botanical illustrations from the Herbs Search library, not product photos.
          </p>
        </div>
      </section>

      {/* WAITLIST */}
      <section id="waitlist" aria-labelledby="waitlist-title" className="scroll-mt-6 border-y border-[var(--border)]">
        <div className="relative mx-auto grid w-full max-w-5xl gap-10 overflow-clip px-6 py-16 md:grid-cols-[1fr_1.25fr] md:items-center sm:py-20">
          <Sprig flip className="pointer-events-none absolute -right-12 -bottom-10 hidden h-44 w-44 text-[var(--accent)] opacity-20 md:block" />
          <div className="relative flex flex-col gap-3">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--highlight)] uppercase">Marketplace waitlist</p>
            <h2 id="waitlist-title" className="font-serif text-4xl leading-tight text-[var(--foreground)]">
              Be Among the First to Discover Our Marketplace
            </h2>
            <p className="text-[16px] leading-relaxed text-[var(--foreground)]/85">
              Join our waitlist to receive a notification when the Herbs Search Marketplace opens and learn about our
              upcoming collection.
            </p>
          </div>
          <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 shadow-[0_1px_0_rgba(31,54,22,0.04),0_12px_32px_-18px_rgba(31,54,22,0.35)] sm:p-8">
            <WaitlistForm source="marketplace" />
          </div>
        </div>
      </section>

      {/* SURVEY TEASER */}
      <section aria-labelledby="survey-teaser-title">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-6 py-16 text-center">
          <h2 id="survey-teaser-title" className="font-serif text-3xl text-[var(--foreground)]">
            Help shape our opening collection
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--muted)]">
            Tell us which herbs and products you&rsquo;d like to see. The survey is optional, takes about a minute, and
            you don&rsquo;t need to join the waitlist to answer it.
          </p>
          <Link
            href="/marketplace/survey"
            className="rounded-full border border-[var(--border)] px-7 py-3 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--highlight)] hover:text-[var(--highlight)]"
          >
            Take the one-minute survey →
          </Link>
        </div>
      </section>
    </main>
  );
}
