import Link from "next/link";
import { publishedIssues, type NewsletterIssue } from "@/content/newsletters";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { issueSource } from "@/lib/waitlist/newsletter";
import { webVersion } from "@/lib/waitlist/newsletter-html";

/** One newsletter issue as a web page, with links to the other issues. */
export async function BotanicalEditIssue({ issue }: { issue: NewsletterIssue }) {
  const html = webVersion(await issueSource(issue));
  const others = publishedIssues().filter((i) => i.slug !== issue.slug);

  return (
    <main className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-5xl px-6 pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "The Botanical Edit" }]} />
      </div>
      {/* Our own newsletter file from src/content/newsletters, never visitor input. */}
      <article className="botanical-issue mx-auto w-full max-w-[640px] py-8 sm:px-0" dangerouslySetInnerHTML={{ __html: html }} />
      {others.length > 0 && (
        <nav aria-labelledby="other-issues" className="mx-auto w-full max-w-[640px] px-6 pb-14">
          <h2 id="other-issues" className="font-serif text-2xl text-[var(--foreground)]">More issues</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {others.map((i) => (
              <li key={i.slug}>
                <Link href={`/the-botanical-edit/${i.slug}`} className="underline underline-offset-2 hover:text-[var(--highlight)]">
                  {i.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </main>
  );
}
