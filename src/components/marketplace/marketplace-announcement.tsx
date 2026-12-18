import Image from "next/image";
import Link from "next/link";
import { Sprig } from "@/components/herbal-kitchen/sprig";
import { WaitlistCtaLink } from "./track";

// Homepage announcement for the upcoming marketplace. It sits in the page flow
// (never a pop-up) and shows botanical illustrations from the library, not
// product photos.
const PLATES = [
  { src: "/herbs/lavender.jpg", alt: "Botanical illustration of lavender", className: "-rotate-6 left-0 top-6" },
  { src: "/herbs/hibiscus.jpg", alt: "Botanical illustration of hibiscus", className: "rotate-5 right-0 top-0" },
  { src: "/herbs/chamomile.jpg", alt: "Botanical illustration of chamomile", className: "rotate-1 left-1/2 bottom-0 -translate-x-1/2" },
];

export function MarketplaceAnnouncement() {
  return (
    <section aria-labelledby="marketplace-announcement-title" className="border-b border-[var(--border)]">
      <div className="mx-auto w-full max-w-5xl px-6 py-14 sm:py-16">
        <div className="relative overflow-hidden rounded-2xl bg-[var(--band)] text-[var(--on-band)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(55% 60% at 85% 20%, rgba(171,80,48,0.20), transparent 65%), radial-gradient(50% 50% at 10% 90%, rgba(184,194,163,0.12), transparent 60%)",
            }}
          />
          <Sprig className="pointer-events-none absolute -left-8 -top-8 h-40 w-40 text-[var(--on-band-soft)] opacity-20" />
          <div className="relative grid items-center gap-10 px-6 py-12 sm:px-10 md:grid-cols-[1.15fr_1fr] md:py-14">
            <div className="flex flex-col gap-4">
              <p className="w-fit rounded-full border border-[rgba(232,201,160,0.45)] px-3 py-1 font-mono text-[11px] tracking-[0.24em] text-[#e8c9a0] uppercase">
                Coming soon
              </p>
              <h2 id="marketplace-announcement-title" className="font-serif text-4xl leading-[1.1] sm:text-5xl">
                The Herbs Search Marketplace <em className="italic text-[#e8c9a0]">Is Coming</em>
              </h2>
              <p className="text-[16px] leading-relaxed text-[var(--on-band-soft)]">
                Discover a thoughtful collection of herbal products inspired by nature and informed by botanical
                knowledge. We are developing a marketplace featuring responsibly sourced dried herbs, tea blends and home
                apothecary essentials.
              </p>
              <p className="text-[16px] leading-relaxed text-[var(--on-band)]">
                Help shape our opening collection and be among the first to know when our marketplace launches.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <WaitlistCtaLink
                  href="/marketplace#waitlist"
                  location="homepage-announcement"
                  className="whitespace-nowrap rounded-full bg-[#ab5030] px-7 py-3.5 text-center text-sm font-medium text-[#fbf6e8] transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c9a0]"
                >
                  Join the Marketplace Waitlist
                </WaitlistCtaLink>
                <Link
                  href="/marketplace/survey"
                  className="whitespace-nowrap rounded-full border border-[var(--on-band-soft)] px-7 py-3.5 text-center text-sm font-medium text-[var(--on-band)] transition hover:border-[#e8c9a0] hover:text-[#e8c9a0]"
                >
                  Help Shape Our Collection
                </Link>
              </div>
            </div>

            <figure className="flex flex-col items-center gap-3">
              <div className="relative h-64 w-full max-w-sm sm:h-72">
                {PLATES.map((p) => (
                  <div
                    key={p.src}
                    className={`absolute w-[58%] overflow-hidden rounded-lg border-4 border-[#fbf6e8] shadow-[0_18px_30px_-16px_rgba(0,0,0,0.6)] ${p.className}`}
                  >
                    <Image src={p.src} alt={p.alt} width={760} height={504} sizes="220px" className="h-auto w-full" />
                  </div>
                ))}
              </div>
              <figcaption className="font-mono text-[10px] tracking-wide text-[var(--on-band-soft)]">
                Botanical illustrations from the Herbs Search library
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
