import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Sprig } from "@/components/herbal-kitchen/sprig";
import { SurveyForm } from "@/components/marketplace/survey-form";

export const metadata: Metadata = {
  title: "Marketplace Survey: Help Shape Our Collection",
  description:
    "Tell us which herbal products and botanicals you'd like to see in the upcoming Herbs Search Marketplace. Optional, about one minute.",
  alternates: { canonical: "/marketplace/survey" },
};

export default async function MarketplaceSurveyPage({ searchParams }: PageProps<"/marketplace/survey">) {
  const { ref } = await searchParams;
  // The signed link from a welcome email. Checked on the server when the
  // survey is sent; here it's only passed along.
  const refToken = typeof ref === "string" && ref.length <= 120 ? ref : null;

  return (
    <main className="flex flex-1 flex-col">
      <section className="relative overflow-hidden border-b border-[var(--border)] bg-[radial-gradient(ellipse_at_top,#fffaf0_0%,var(--background)_55%,var(--surface)_100%)] dark:bg-none">
        <Sprig className="pointer-events-none absolute -left-12 -top-4 h-28 w-28 text-[var(--accent)] opacity-35 sm:-left-4 sm:top-6 sm:h-48 sm:w-48 sm:opacity-55" />
        <Sprig flip className="pointer-events-none absolute -right-12 -top-4 h-28 w-28 text-[var(--accent)] opacity-35 sm:-right-4 sm:top-6 sm:h-48 sm:w-48 sm:opacity-55" />
        <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-6 py-14 text-center sm:py-16">
          <p className="font-mono text-xs tracking-[0.2em] text-[var(--highlight)] uppercase">Marketplace survey · about 1 minute</p>
          <h1 className="font-serif text-4xl leading-tight text-[var(--foreground)] sm:text-5xl">
            Help Shape the Future of Herbs Search
          </h1>
          <p className="max-w-2xl text-[17px] leading-relaxed text-[var(--foreground)]/85">
            We&rsquo;re developing our opening marketplace collection and would love your input. Your responses will
            help us select products that reflect the interests of our community.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-3xl px-6 pt-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Marketplace", href: "/marketplace" },
            { label: "Survey" },
          ]}
        />
      </div>

      <div className="mx-auto w-full max-w-3xl px-6 py-10 sm:py-12">
        <SurveyForm refToken={refToken} />
      </div>
    </main>
  );
}
