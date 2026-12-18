import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Sprig } from "@/components/herbal-kitchen/sprig";
import { LeafMark } from "@/components/leaf-mark";
import { WaitlistCtaLink } from "@/components/marketplace/track";
import { NewsletterSignup } from "@/components/marketplace/newsletter-signup";
import { DEFAULT_OG_IMAGE } from "@/lib/og-image";
import { absoluteUrl } from "@/lib/site-url";

const TITLE = "About Herbs Search | Our Story, Mission & Botanical Research";
const DESCRIPTION =
  "Discover the story behind Herbs Search, a nurse-founded botanical encyclopedia connecting traditional herbal wisdom, scientific research, herbal education, and responsibly sourced products.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl("/about"),
    siteName: "Herbs Search",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

/**
 * Founder photograph. Leave as null to show the botanical illustration instead.
 * To use a photo, add it to public/brand/ (portrait, about 4:5, at least
 * 800px wide) and set its path here, e.g. "/brand/jazmin-sefah.jpg".
 */
const FOUNDER_PHOTO: string | null = null;

const FOUNDER = {
  name: "Jazmin Sefah",
  title: "Founder & CEO, Herbs Search, LLC",
};

// Photographs chosen to suit each part of the site.
const FEATURES = [
  {
    title: "Botanical Research Library",
    text: "Explore hundreds of herbs, their traditional uses, scientific research, active compounds, and safety considerations.",
    href: "/herbs",
    cta: "Explore the Herbal Library",
    image: "/brand/about-research-library.jpg",
    alt: "An antique herbal book open to drawings of chamomile and peppermint, beside a brass microscope, magnifying glass and jars of dried herbs",
  },
  {
    title: "Intelligent Herbal Search",
    text: "Discover botanicals associated with health concerns, body systems, and wellness interests.",
    href: "/topics",
    cta: "Browse health topics",
    image: "/brand/about-herbal-search.jpg",
    alt: "A laptop showing the Herbs Search homepage on a wooden table with rosemary, mint, a mortar and pestle and jars of dried herbs",
  },
  {
    title: "The Herbal Kitchen",
    text: "Explore herbal recipes, tea preparations, and traditional home apothecary practices.",
    href: "/herbal-kitchen",
    cta: "Visit The Herbal Kitchen",
    image: "/brand/about-herbal-kitchen.jpg",
    alt: "A cup of chamomile tea on a sunlit kitchen table with fresh mint, sage, a tea strainer and jars of dried chamomile",
  },
  {
    title: "Herbal Education",
    text: "Expand your knowledge through informative articles, visual guides, and educational videos.",
    href: "/preparations",
    cta: "Learn about herbal preparations",
    image: "/brand/about-herbal-education.jpg",
    alt: "An open botanical field guide with drawings of echinacea and yarrow, a sketchbook, watercolour paints and a magnifying glass",
    more: [
      { label: "Traditions", href: "/traditions" },
      { label: "Glossary", href: "/glossary" },
    ],
  },
  {
    title: "The Herbs Search Marketplace",
    soon: true,
    text: "Discover a curated collection of herbal products, with an emphasis on quality, responsible sourcing, and transparency.",
    href: "/marketplace",
    cta: "Preview the marketplace",
    image: "/brand/marketplace-apothecary.webp",
    alt: "Illustration of a traditional apothecary with wooden shelves of glass jars, hanging dried herbs and potted plants",
  },
];

const VALUES = [
  {
    name: "Integrity",
    text: "Present botanical information responsibly without overstating scientific evidence.",
  },
  {
    name: "Education",
    text: "Empower individuals through knowledge rather than promises.",
  },
  {
    name: "Transparency",
    text: "Promote clarity in research, ingredients, product sourcing, and safety information.",
  },
  {
    name: "Quality",
    text: "Prioritize the quality and authenticity of our future herbal products.",
  },
  {
    name: "Respect for Nature",
    text: "Honor the natural world and the cultural traditions that have preserved botanical knowledge across generations.",
  },
  {
    name: "Accessibility",
    text: "Make herbal knowledge available to everyone, regardless of experience or background.",
  },
];

// schema.org AboutPage, pointing at the Organization the homepage describes, with its founder.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${absoluteUrl("/about")}#about`,
  url: absoluteUrl("/about"),
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { "@id": `${absoluteUrl("/")}#website` },
  mainEntity: {
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}#organization`,
    name: "Herbs Search",
    legalName: "Herbs Search, LLC",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/herbssearch-logo.png"),
    founder: {
      "@type": "Person",
      name: FOUNDER.name,
      jobTitle: "Founder & CEO",
    },
  },
};

function Ornament({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${tone === "dark" ? "text-[var(--on-band-soft)]/50" : "text-[var(--border)]"}`}
      aria-hidden="true"
    >
      <span className="h-px w-14 bg-current" />
      <span
        className={
          tone === "dark" ? "text-[#e8c9a0]" : "text-[var(--highlight)]"
        }
      >
        ❦
      </span>
      <span className="h-px w-14 bg-current" />
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs tracking-[0.2em] text-[var(--highlight)] uppercase">
      {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section
        aria-labelledby="about-title"
        className="relative isolate overflow-hidden bg-[var(--band)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 50% at 20% 15%, rgba(184,194,163,0.16), transparent 60%), radial-gradient(50% 45% at 85% 80%, rgba(171,80,48,0.16), transparent 60%), linear-gradient(180deg, var(--band) 0%, var(--band-2) 60%, var(--band) 100%)",
          }}
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-1/2 -z-10 h-[70%] w-[140%] -translate-x-1/2 opacity-[0.08]"
          viewBox="0 0 1200 500"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M0,500 C150,420 220,320 260,220 C300,320 340,420 420,500 M420,500 C460,380 520,280 600,180 C680,280 740,380 780,500 M780,500 C830,400 890,300 960,220 C1010,300 1060,400 1200,500"
            fill="none"
            stroke="var(--on-band)"
            strokeWidth="2"
          />
        </svg>
        <Sprig className="pointer-events-none absolute -top-6 -left-6 h-40 w-40 text-[var(--on-band-soft)] opacity-20 sm:h-52 sm:w-52" />
        <Sprig
          flip
          className="pointer-events-none absolute -top-6 -right-6 hidden h-52 w-52 text-[var(--on-band-soft)] opacity-15 sm:block"
        />

        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-6 py-24 text-center sm:py-32">
          <p className="rounded-full border border-[rgba(232,201,160,0.45)] px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.28em] text-[#e8c9a0] uppercase">
            Our story
          </p>
          <h1
            id="about-title"
            className="font-serif text-5xl leading-[1.05] text-[var(--on-band)] sm:text-7xl"
          >
            About Herbs Search
          </h1>
          <p className="font-serif text-2xl text-[#e8c9a0] italic sm:text-3xl">
            Discover the Power of Plants
          </p>
          <Ornament tone="dark" />
          <p className="max-w-2xl text-lg leading-relaxed text-[var(--on-band-soft)]">
            Herbs Search was founded on the belief that botanical knowledge
            should be accessible, understandable, and grounded in both
            traditional wisdom and modern science.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl px-6 pt-6">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        />
      </div>

      {/* FOUNDER STORY */}
      <section aria-labelledby="story-title">
        <div className="mx-auto grid w-full max-w-5xl items-center gap-10 px-6 py-14 sm:py-20 md:grid-cols-[1.2fr_1fr] md:gap-14">
          <div className="flex flex-col gap-5">
            <Eyebrow>How it began</Eyebrow>
            <h2
              id="story-title"
              className="font-serif text-4xl leading-tight text-[var(--foreground)] sm:text-5xl"
            >
              A nurse&rsquo;s love of plants
            </h2>
            <p className="text-[17px] leading-relaxed text-[var(--foreground)]/90 first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-[var(--highlight)]">
              As a nurse with a bachelor&rsquo;s degree in biology, I have
              devoted my career to caring for others. My passion for medicinal
              plants grew from my love of gardening and my fascination with the
              remarkable relationship between nature, science, and human health.
              As I explored the world of herbal wellness, I discovered a wealth
              of knowledge that was often fragmented, difficult to navigate, or
              overshadowed by misleading health claims.
            </p>
            <p className="border-l-2 border-[var(--highlight)] pl-5 font-serif text-2xl leading-snug text-[var(--foreground)] italic sm:text-3xl">
              I created HerbsSearch.com to bridge that gap.
            </p>
          </div>

          <figure className="mx-auto w-full max-w-sm">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-[var(--border)]"
              />
              <div className="relative overflow-hidden rounded-2xl border-4 border-[var(--background)] bg-[var(--background)] shadow-[0_24px_40px_-24px_rgba(31,54,22,0.55)]">
                {FOUNDER_PHOTO ? (
                  <Image
                    src={FOUNDER_PHOTO}
                    alt={`${FOUNDER.name}, founder of Herbs Search`}
                    width={800}
                    height={1000}
                    sizes="(min-width: 768px) 384px, 90vw"
                    className="aspect-[4/5] h-auto w-full object-cover"
                  />
                ) : (
                  <Image
                    src="/herbs/elderberry.jpg"
                    alt="Antique-style botanical illustration of elderberry, with flowers, leaves and berry clusters"
                    width={660}
                    height={1001}
                    sizes="(min-width: 768px) 384px, 90vw"
                    className="h-auto w-full"
                  />
                )}
              </div>
            </div>
            <figcaption className="mt-5 text-center font-mono text-[10px] tracking-wide text-[var(--muted)]">
              {FOUNDER_PHOTO
                ? `${FOUNDER.name}, Founder & CEO`
                : "Elderberry, from the Herbs Search library"}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* MISSION */}
      <section
        aria-labelledby="mission-title"
        className="relative overflow-clip border-y border-[var(--border)] bg-[var(--surface)]"
      >
        <Sprig className="pointer-events-none absolute -bottom-8 -left-8 hidden h-44 w-44 text-[var(--accent)] opacity-15 md:block" />
        <Sprig
          flip
          className="pointer-events-none absolute -top-8 -right-8 hidden h-44 w-44 text-[var(--accent)] opacity-15 md:block"
        />
        <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-6 py-16 text-center sm:py-24">
          <Eyebrow>Our mission</Eyebrow>
          <h2 id="mission-title" className="sr-only">
            Our Mission
          </h2>
          <p className="font-serif text-3xl leading-snug text-[var(--foreground)] sm:text-4xl sm:leading-snug">
            Our mission is to empower individuals to explore the world of
            botanicals through{" "}
            <em className="text-[var(--highlight)] italic">
              accessible education
            </em>
            ,{" "}
            <em className="text-[var(--highlight)] italic">
              transparent research
            </em>
            , and{" "}
            <em className="text-[var(--highlight)] italic">
              responsibly sourced herbal products
            </em>
            .
          </p>
          <Ornament />
          <p className="max-w-2xl text-[17px] leading-relaxed text-[var(--muted)]">
            We strive to bridge the gap between centuries of traditional herbal
            knowledge and contemporary scientific understanding, giving
            individuals the resources to make more informed wellness decisions.
          </p>
        </div>
      </section>

      {/* PLATFORM FEATURES */}
      <section aria-labelledby="platform-title">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-16 sm:py-20">
          <div className="flex flex-col items-center gap-4 text-center">
            <Eyebrow>What we offer</Eyebrow>
            <h2
              id="platform-title"
              className="font-serif text-4xl leading-tight text-[var(--foreground)] sm:text-5xl"
            >
              More Than an Herbal Encyclopedia
            </h2>
            <Ornament />
            <p className="max-w-2xl text-[17px] leading-relaxed text-[var(--muted)]">
              Herbs Search is an evolving platform designed to bring together
              botanical discovery, education, and herbal commerce in one
              comprehensive destination. Our platform is designed to offer:
            </p>
          </div>

          <ol className="flex flex-col gap-6">
            {FEATURES.map((f, i) => (
              <li
                key={f.title}
                className={`grid items-center gap-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5 sm:p-6 md:gap-10 ${i % 2 === 1 ? "md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]" : "md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]"}`}
              >
                <div
                  className={`relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-[var(--border)] ${i % 2 === 1 ? "md:order-2" : ""}`}
                >
                  <Image
                    src={f.image}
                    alt={f.alt}
                    fill
                    sizes="(min-width: 768px) 400px, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.2em] text-[var(--highlight)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f.soon && (
                      <span className="rounded-full bg-[var(--highlight-soft)] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[var(--highlight)] uppercase">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-3xl leading-tight text-[var(--foreground)]">
                    {f.title}
                  </h3>
                  <p className="text-[16px] leading-relaxed text-[var(--foreground)]/85">
                    {f.text}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
                    <Link
                      href={f.href}
                      className="font-medium text-[var(--foreground)] underline decoration-[var(--highlight)] underline-offset-4 hover:text-[var(--highlight)]"
                    >
                      {f.cta} <span aria-hidden="true">→</span>
                    </Link>
                    {f.more?.map((m) => (
                      <Link
                        key={m.href}
                        href={m.href}
                        className="text-[var(--muted)] underline decoration-[var(--border)] underline-offset-4 hover:text-[var(--highlight)]"
                      >
                        {m.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <p className="mx-auto max-w-2xl text-center font-serif text-xl leading-relaxed text-[var(--foreground)] italic sm:text-2xl">
            As we grow, we aspire to foster a community that connects herbal
            enthusiasts, growers, wellness educators, and qualified herbal
            practitioners.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section
        aria-labelledby="values-title"
        className="border-y border-[var(--border)] bg-[var(--surface)]"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16 sm:py-20">
          <div className="flex flex-col items-center gap-4 text-center">
            <Eyebrow>What guides us</Eyebrow>
            <h2
              id="values-title"
              className="font-serif text-4xl leading-tight text-[var(--foreground)] sm:text-5xl"
            >
              Our Values
            </h2>
            <Ornament />
          </div>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <li
                key={v.name}
                className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-6"
              >
                <LeafMark className="h-6 w-6 text-[var(--highlight)]" />
                <h3 className="font-serif text-2xl text-[var(--foreground)]">
                  {v.name}
                </h3>
                <p className="text-[15px] leading-relaxed text-[var(--muted)]">
                  {v.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FOUNDER'S MESSAGE */}
      <section aria-labelledby="message-title">
        <div className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
          <article className="relative overflow-clip rounded-sm border border-[var(--border)] bg-[var(--background)] px-6 py-12 shadow-[0_1px_0_rgba(31,54,22,0.04),0_28px_50px_-30px_rgba(31,54,22,0.45)] sm:px-14 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-sm border border-[var(--border)]/70"
            />
            <Sprig className="pointer-events-none absolute -bottom-6 -left-6 h-36 w-36 text-[var(--accent)] opacity-15" />
            <div className="relative flex flex-col gap-6">
              <div className="flex flex-col items-center gap-4 text-center">
                <Image
                  src="/brand/herbssearch-logo.png"
                  alt="Herbs Search"
                  width={650}
                  height={420}
                  sizes="140px"
                  className="h-16 w-auto dark:rounded-xl dark:bg-[#fbf6e8] dark:px-3 dark:py-1.5"
                />
                <h2
                  id="message-title"
                  className="font-mono text-xs tracking-[0.2em] text-[var(--highlight)] uppercase"
                >
                  A Message From Our Founder
                </h2>
                <Ornament />
              </div>
              <blockquote className="font-serif text-xl leading-relaxed text-[var(--foreground)] italic sm:text-2xl sm:leading-relaxed">
                <p>
                  <span
                    aria-hidden="true"
                    className="mr-1 font-serif text-4xl leading-none text-[var(--highlight)] not-italic"
                  >
                    &ldquo;
                  </span>
                  I am a healer at heart and in practice. My journey as a nurse
                  has taught me the importance of compassion, education, and
                  informed decision-making. Herbs Search is an extension of that
                  philosophy and my passion for the natural world. My vision is
                  to create a trusted space where curiosity meets knowledge,
                  traditional wisdom meets modern science, and individuals feel
                  empowered to explore the remarkable world of plants.
                  <span
                    aria-hidden="true"
                    className="ml-1 font-serif text-4xl leading-none text-[var(--highlight)] not-italic"
                  >
                    &rdquo;
                  </span>
                </p>
              </blockquote>
              <footer className="flex flex-col items-end gap-1 pt-2">
                <span
                  aria-hidden="true"
                  className="mb-2 h-px w-48 bg-[var(--border)]"
                />
                <p className="font-serif text-3xl text-[var(--foreground)] italic">
                  {FOUNDER.name}
                </p>
                <p className="text-sm text-[var(--muted)]">{FOUNDER.title}</p>
              </footer>
            </div>
          </article>
        </div>
      </section>

      {/* GROW WITH US */}
      <section
        aria-labelledby="grow-title"
        className="border-t border-[var(--border)]"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16 sm:py-20">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
            <Eyebrow>Join our community</Eyebrow>
            <h2
              id="grow-title"
              className="font-serif text-4xl leading-tight text-[var(--foreground)] sm:text-5xl"
            >
              Grow With Us
            </h2>
            <Ornament />
            <p className="max-w-2xl text-[17px] leading-relaxed text-[var(--foreground)]/85">
              Whether you are an experienced herbal enthusiast, an avid
              gardener, or simply beginning your botanical journey, we invite
              you to explore, learn, and grow alongside us.
            </p>
            <p className="max-w-2xl text-[17px] leading-relaxed text-[var(--muted)]">
              Join our community and be among the first to discover our upcoming
              marketplace, educational resources, and new herbal products.
            </p>
            <div className="flex w-full flex-col gap-3 pt-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
              <Link
                href="/herbs"
                className="rounded-full bg-[var(--accent)] px-7 py-3.5 text-center text-sm font-medium whitespace-nowrap text-[var(--accent-foreground)] transition hover:opacity-90"
              >
                Explore the Herbal Library
              </Link>
              <WaitlistCtaLink
                href="/marketplace#waitlist"
                location="about-page"
                className="rounded-full bg-[#ab5030] px-7 py-3.5 text-center text-sm font-medium whitespace-nowrap text-[#fbf6e8] transition hover:opacity-90"
              >
                Join the Marketplace Waitlist
              </WaitlistCtaLink>
              <a
                href="#newsletter"
                className="rounded-full border border-[var(--border)] px-7 py-3.5 text-center text-sm font-medium whitespace-nowrap text-[var(--foreground)] transition hover:border-[var(--highlight)] hover:text-[var(--highlight)]"
              >
                Subscribe to Our Newsletter
              </a>
            </div>
          </div>

          <div id="newsletter" className="scroll-mt-6">
            <NewsletterSignup source="about" />
          </div>

          <div className="flex flex-col items-center gap-3 pt-4 text-center">
            <p className="font-serif text-3xl text-[var(--foreground)] italic sm:text-4xl">
              Discover the{" "}
              <span className="text-[var(--highlight)]">Power</span> of Plants.
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
              Herbs Search is an educational resource. Information provided on
              this website is not intended to diagnose, treat, cure, or prevent
              disease and should not replace professional medical advice.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
