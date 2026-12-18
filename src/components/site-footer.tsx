import Link from "next/link";
import { BUSINESS_ADDRESS_ONE_LINE, BUSINESS_NAME, BUSINESS_PHONE } from "@/lib/business";
import { FooterNewsletter } from "@/components/marketplace/newsletter-signup";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto w-full max-w-5xl px-6 pt-10 empty:hidden">
        <FooterNewsletter />
      </div>
      <div className="mx-auto w-full max-w-5xl px-6 py-8 text-sm text-[var(--muted)]">
        <p>Discover the Power of Plants — an educational botanical resource.</p>
        <p className="mt-1">
          Information provided is for educational purposes and is not a substitute for
          professional medical advice.
        </p>
        <address className="mt-3 not-italic">{BUSINESS_NAME} · {BUSINESS_ADDRESS_ONE_LINE} ·{" "}
          <a href={`tel:${BUSINESS_PHONE.tel}`} className="whitespace-nowrap hover:text-[var(--foreground)]">
            {BUSINESS_PHONE.display} ({BUSINESS_PHONE.vanity})
          </a>
        </address>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
          <Link href="/about" className="hover:text-[var(--foreground)]">
            About Us
          </Link>
          <Link href="/privacy" className="hover:text-[var(--foreground)]">
            Privacy Policy
          </Link>
          <Link href="/contact" className="hover:text-[var(--foreground)]">
            Contact Us
          </Link>
        </p>
      </div>
    </footer>
  );
}
