import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { FadeIn } from "@/components/motion/fade-in";
import { HerbGrid, HerbCardMotion } from "@/components/motion/herb-grid";
import { HerbImage } from "@/components/herb-image";
import { BODY_SYSTEM_NOTES } from "@/lib/plain-language";
import { herbPath } from "@/lib/herb-slugs";

// Category and body-system views are pages search engines may list; search
// results (?q=) are not, so their canonical is the view without the search.
export async function generateMetadata({ searchParams }: { searchParams: Promise<SearchParams> }): Promise<Metadata> {
  const params = await searchParams;
  return {
    title: "The Herbal Library",
    description: "Search and browse the full herb database by name, category, or body system.",
    alternates: {
      canonical: libraryHref({
        category: firstValue(params.category).slice(0, MAX_QUERY_LENGTH),
        bodySystem: firstValue(params.bodySystem).slice(0, MAX_QUERY_LENGTH),
      }),
    },
  };
}

type SearchParams = { q?: string | string[]; category?: string | string[]; bodySystem?: string | string[] };

// Longest search phrase that reaches the database; anything longer is cut, so
// huge machine-made queries can't be used to load the database.
const MAX_QUERY_LENGTH = 100;

// A parameter repeated in the address (?q=a&q=b) arrives as a list; use the first.
function firstValue(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

// Common abbreviations people type, searched as the topic name they stand for.
// Short terms like "uti" would otherwise match inside unrelated words ("therapeutic").
// A list searches every word in it, for conditions herbs describe in different words.
const ERECTILE_DYSFUNCTION_TERMS = ["erectile", "impotence", "impotency"];
const SEARCH_ALIASES: Record<string, string | string[]> = {
  uti: "urinary tract infection",
  utis: "urinary tract infection",
  hypertension: "high blood pressure",
  hypertensive: "high blood pressure",
  hypotension: "low blood pressure",
  hypotensive: "low blood pressure",
  "atopic dermatitis": "eczema",
  alopecia: "hair loss",
  xerosis: "dry skin",
  "menopause weight gain": "menopausal weight gain",
  "menopausal weight": "menopausal weight gain",
  "menopause weight": "menopausal weight gain",
  // Everyday names for the "Fungal Skin and Nail Infections" topic.
  "toe fungus": "fungal skin and nail",
  "toenail fungus": "fungal skin and nail",
  "toe nail fungus": "fungal skin and nail",
  "toenail fungal infection": "fungal skin and nail",
  "foot fungus": "fungal skin and nail",
  "nail fungus": "fungal skin and nail",
  "fingernail fungus": "fungal skin and nail",
  onychomycosis: "fungal skin and nail",
  "athlete's foot": "fungal skin and nail",
  "athlete’s foot": "fungal skin and nail",
  "athletes foot": "fungal skin and nail",
  "athlete foot": "fungal skin and nail",
  "athletes feet": "fungal skin and nail",
  "tinea pedis": "fungal skin and nail",
  ringworm: "fungal skin and nail",
  // Everyday words for the "Cancer Research" topic.
  tumor: "cancer research",
  tumors: "cancer research",
  tumour: "cancer research",
  tumours: "cancer research",
  leukemia: "cancer research",
  leukaemia: "cancer research",
  anticancer: "cancer research",
  "anti-cancer": "cancer research",
  "anti cancer": "cancer research",
  cancers: "cancer research",
  // Older herb texts say "impotence"; newer ones say "erectile dysfunction".
  // "ed" alone would otherwise match inside almost every word.
  "erectile dysfunction": ERECTILE_DYSFUNCTION_TERMS,
  erectile: ERECTILE_DYSFUNCTION_TERMS,
  ed: ERECTILE_DYSFUNCTION_TERMS,
  impotence: ERECTILE_DYSFUNCTION_TERMS,
  impotent: ERECTILE_DYSFUNCTION_TERMS,
  impotency: ERECTILE_DYSFUNCTION_TERMS,
};

// The words a search looks for: an alias's words, or what the visitor typed.
function searchTerms(q: string): string[] {
  const alias = SEARCH_ALIASES[q.trim().toLowerCase()];
  if (alias) return Array.isArray(alias) ? alias : [alias];
  return q ? [q] : [];
}

function libraryHref(params: { category?: string; q?: string; bodySystem?: string }) {
  const sp = new URLSearchParams();
  if (params.category) sp.set("category", params.category);
  if (params.q) sp.set("q", params.q);
  if (params.bodySystem) sp.set("bodySystem", params.bodySystem);
  const qs = sp.toString();
  return qs ? `/herbs?${qs}` : "/herbs";
}

// The library's database lookups are saved for a day so most visits don't
// touch the database. The deployment is part of the key, so each new
// deployment (including a plain redeploy) starts with fresh herb lists.
const loadLibrary = unstable_cache(
  async (category: string, bodySystem: string, terms: string[]) => {
    const [herbs, categories, bodySystems] = await Promise.all([
      prisma.herb.findMany({
        where: {
          AND: [
            category ? { category: { equals: category, mode: "insensitive" } } : {},
            bodySystem
              ? {
                  symptoms: {
                    some: { symptom: { bodySystem: { slug: bodySystem } } },
                  },
                }
              : {},
            terms.length
              ? {
                  OR: terms.flatMap((term) => [
                    { name: { contains: term, mode: "insensitive" as const } },
                    { scientificName: { contains: term, mode: "insensitive" as const } },
                    { uses: { contains: term, mode: "insensitive" as const } },
                    { summary: { contains: term, mode: "insensitive" as const } },
                    // Other names (e.g. "lingzhi", "bitter melon") and symptom topics (e.g. "blood pressure")
                    { synonyms: { some: { name: { contains: term, mode: "insensitive" as const } } } },
                    { symptoms: { some: { symptom: { name: { contains: term, mode: "insensitive" as const } } } } },
                  ]),
                }
              : {},
          ],
        },
        // Only the fields the cards show (cached data can't hold dates).
        select: {
          id: true,
          name: true,
          scientificName: true,
          category: true,
          imageUrl: true,
          summary: true,
          // Topics shown on each card when browsing a body system (none otherwise).
          symptoms: {
            where: bodySystem ? { symptom: { bodySystem: { slug: bodySystem } } } : { id: { in: [] } },
            select: { symptom: { select: { name: true } } },
          },
        },
        orderBy: { name: "asc" },
      }),
      prisma.herb.findMany({
        distinct: ["category"],
        select: { category: true },
        orderBy: { category: "asc" },
      }),
      prisma.bodySystem.findMany({ select: { slug: true, name: true }, orderBy: { name: "asc" } }),
    ]);
    return { herbs, categories, bodySystems };
  },
  ["herb-library", process.env.VERCEL_DEPLOYMENT_ID ?? "local"],
  { revalidate: 86400 },
);

export default async function HerbLibraryPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const q = firstValue(params.q).slice(0, MAX_QUERY_LENGTH);
  const category = firstValue(params.category).slice(0, MAX_QUERY_LENGTH);
  const bodySystem = firstValue(params.bodySystem).slice(0, MAX_QUERY_LENGTH);
  const terms = searchTerms(q);

  const { herbs, categories, bodySystems } = await loadLibrary(category, bodySystem, terms);

  const isFiltered = Boolean(q || category || bodySystem);
  const activeBodySystem = bodySystems.find((b) => b.slug === bodySystem);
  const bodySystemNote = activeBodySystem ? BODY_SYSTEM_NOTES[activeBodySystem.slug] : undefined;

  return (
    <main className="flex flex-1 flex-col">
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-12 sm:py-16">
          <FadeIn className="flex max-w-2xl flex-col gap-3">
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--highlight)] uppercase">
              The Herbal Library
            </p>
            <h1 className="font-serif text-3xl leading-tight text-[var(--foreground)] sm:text-4xl">
              Search the full collection
            </h1>
            <p className="text-[15px] text-[var(--muted)]">
              Browse every herb in the database by name, category, or the body system it's
              traditionally associated with.
            </p>
          </FadeIn>

          <FadeIn delay={0.1} className="flex flex-col gap-3">
            <form method="GET" action="/herbs" className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <input type="hidden" name="category" value={category} />
              <input type="hidden" name="bodySystem" value={bodySystem} />
              <input
                type="search"
                name="q"
                defaultValue={q}
                placeholder="Search by name or traditional use…"
                className="flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--highlight)]"
              />
              <button
                type="submit"
                className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-foreground)] transition hover:opacity-90"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap gap-2">
              <a
                href={libraryHref({ q, bodySystem })}
                className={`font-mono rounded-full border px-4 py-1.5 text-xs uppercase tracking-wide transition-colors ${
                  category
                    ? "border-[var(--border)] text-[var(--muted)] hover:border-[var(--highlight)] hover:text-[var(--foreground)]"
                    : "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                }`}
              >
                All categories
              </a>
              {categories.map((c) => (
                <a
                  key={c.category}
                  href={libraryHref({ category: c.category, q, bodySystem })}
                  className={`font-mono rounded-full border px-4 py-1.5 text-xs uppercase tracking-wide transition-colors ${
                    category === c.category
                      ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                      : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--highlight)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {c.category}
                </a>
              ))}
            </div>

            {activeBodySystem && (
              <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
                Filtered by body system:
                <span className="font-mono rounded-full bg-[var(--highlight-soft)] px-3 py-1 text-xs uppercase tracking-wide text-[var(--highlight)]">
                  {activeBodySystem.name}
                </span>
                <a href={libraryHref({ q, category })} className="text-xs underline hover:text-[var(--foreground)]">
                  Clear
                </a>
              </div>
            )}
            {bodySystemNote && (
              <p
                role="note"
                className="max-w-2xl rounded-xl border border-[var(--caution-border)] bg-[var(--caution-bg)] p-4 text-sm leading-relaxed text-[var(--caution)]"
              >
                {bodySystemNote}
              </p>
            )}
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-6 py-12">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-xl text-[var(--foreground)]">
            {isFiltered ? "Results" : "Full collection"}
          </h2>
          <p className="font-mono text-xs text-[var(--muted)]">
            {herbs.length} herb{herbs.length === 1 ? "" : "s"}
          </p>
        </div>

        <HerbGrid>
          {herbs.map((herb, index) => (
            <HerbCardMotion key={herb.id} href={herbPath(herb)}>
              <div className="font-mono flex items-baseline justify-between text-[11px] tracking-wide text-[var(--muted)]">
                <span>No. {String(index + 1).padStart(3, "0")}</span>
                <span className="uppercase text-[var(--highlight)]">{herb.category}</span>
              </div>
              <HerbImage
                src={herb.imageUrl}
                alt={`Botanical illustration of ${herb.name}`}
                className="aspect-[4/3] w-full bg-[var(--surface-2)]"
                sizes="(min-width: 1280px) 170px, (min-width: 1024px) 19vw, (min-width: 640px) 28vw, 56vw"
              />
              <h3 className="font-serif text-xl text-[var(--foreground)] group-hover:text-[var(--highlight)]">
                {herb.name}
              </h3>
              <p className="font-mono text-xs italic text-[var(--muted)]">
                {herb.scientificName}
              </p>
              <p className="text-sm text-[var(--foreground)]/80">{herb.summary}</p>
              {herb.symptoms.length > 0 && (
                <p className="font-mono text-[11px] tracking-wide text-[var(--highlight)] uppercase">
                  {herb.symptoms.map((hs) => hs.symptom.name).join(" · ")}
                </p>
              )}
            </HerbCardMotion>
          ))}
        </HerbGrid>

        {herbs.length === 0 && (
          <p className="rounded-xl border border-dashed border-[var(--border)] p-10 text-center text-sm text-[var(--muted)]">
            {activeBodySystem
              ? `No herbs are linked to ${activeBodySystem.name} yet — that connection work hasn't been sourced yet.`
              : "No herbs matched your search. Try a different term or category."}
          </p>
        )}
      </section>
    </main>
  );
}
