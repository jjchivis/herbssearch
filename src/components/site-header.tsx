import Image from "next/image";
import Link from "next/link";
import { BotanicalEditLink } from "@/components/botanical-edit-link";
import { FIRST_ISSUE_AT, publishedIssues } from "@/content/newsletters";

export function SiteHeader() {
  return (
    <header className="border-b border-[var(--border)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-2 px-6 py-3">
        {/* The logo's lettering is dark green and brown, so in dark mode it sits on a cream backing. */}
        <Link href="/" className="dark:rounded-2xl dark:bg-[#fbf6e8] dark:px-4 dark:py-2">
          <Image
            src="/brand/herbssearch-logo.png"
            alt="HerbsSearch — Discover the Power of Plants"
            width={650}
            height={420}
            priority
            className="h-14 w-auto"
          />
        </Link>
        <nav className="flex max-w-full flex-wrap items-center justify-center gap-x-5 gap-y-1 whitespace-nowrap text-sm text-[var(--muted)] sm:gap-x-6">
          <Link href="/" className="hover:text-[var(--foreground)]">
            Discover
          </Link>
          <Link href="/herbs" className="hover:text-[var(--foreground)]">
            Herbal Library
          </Link>
          <Link href="/topics" className="hover:text-[var(--foreground)]">
            Health Topics
          </Link>
          <Link href="/sources" className="hover:text-[var(--foreground)]">
            Sources
          </Link>
          <Link href="/herbal-kitchen" className="hover:text-[var(--foreground)]">
            The Herbal Kitchen
          </Link>
          <BotanicalEditLink opensAt={FIRST_ISSUE_AT} open={publishedIssues().length > 0} className="hover:text-[var(--foreground)]" />
          <Link href="/marketplace" className="group inline-flex items-center gap-1.5 hover:text-[var(--foreground)]">
            Marketplace
            <span className="rounded-full border border-[var(--highlight)]/40 px-1.5 py-px font-mono text-[9px] tracking-[0.12em] text-[var(--highlight)] uppercase">
              Coming Soon
            </span>
          </Link>
          <Link href="/about" className="hover:text-[var(--foreground)]">
            About Us
          </Link>
          <Link href="/contact" className="hover:text-[var(--foreground)]">
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
