import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BUSINESS_ADDRESS_ONE_LINE, BUSINESS_EMAIL, BUSINESS_NAME, BUSINESS_PHONE } from "@/lib/business";

// Describes what the site actually does today. If a new form, cookie, service
// provider or analytics tool is added, update this page in the same change.
const LAST_UPDATED = "December 17, 2026";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Herbs Search collects, uses and protects your information.",
  alternates: { canonical: "/privacy" },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-serif text-2xl text-[var(--foreground)]">{title}</h2>
      <div className="flex flex-col gap-3 text-[16px] leading-relaxed text-[var(--foreground)]/85">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-12 sm:py-16">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <header className="flex flex-col gap-2">
        <h1 className="font-serif text-5xl text-[var(--foreground)]">Privacy Policy</h1>
        <p className="text-sm text-[var(--muted)]">Last updated {LAST_UPDATED}</p>
        <p className="text-[16px] leading-relaxed text-[var(--foreground)]/85">
          {BUSINESS_NAME} (&ldquo;Herbs Search&rdquo;, &ldquo;we&rdquo;) runs www.herbssearch.com. This page explains what
          information we collect, why, and the choices you have. In short: we collect as little as we can, we never sell
          your information, and you can unsubscribe at any time.
        </p>
      </header>

      <Section title="Browsing the library">
        <p>
          You can read the whole botanical library without an account and without giving us any personal information.
        </p>
        <p>
          We use Vercel Web Analytics to count page views and visits and to see which pages and sign-up forms are used.
          It doesn&rsquo;t use cookies and doesn&rsquo;t identify you. The events we record for our forms (for example
          &ldquo;someone joined the waitlist from the marketplace page&rdquo;) never include your email address, your name
          or your survey answers.
        </p>
        <p>
          Like every website, our hosting provider processes your IP address to deliver pages and protect the site from
          abuse. To stop automated sign-ups, our forms keep a short-lived counter per connection. It stores a scrambled,
          one-way code instead of your IP address, and old counters are cleared within about a day.
        </p>
      </Section>

      <Section title="The marketplace waitlist and newsletter">
        <p>If you join the marketplace waitlist or subscribe to our newsletter, we store:</p>
        <ul className="list-disc pl-6">
          <li>your email address, and your first name if you give it;</li>
          <li>which emails you asked for: the marketplace launch notice, our newsletter and offers, or both;</li>
          <li>when you agreed, on which form, and the exact wording you agreed to;</li>
          <li>whether you have confirmed your email address or unsubscribed;</li>
          <li>
            the page you signed up on and, if you arrived from a link or campaign, the name of the referring website and
            any campaign tags in that link (such as &ldquo;utm_source&rdquo;).
          </li>
        </ul>
        <p>
          We send you an email to confirm your address. Until you confirm it, we send nothing else. The marketplace launch
          notice and our newsletter are separate choices: joining the waitlist doesn&rsquo;t subscribe you to the
          newsletter unless you tick that box, and taking the survey doesn&rsquo;t subscribe you to anything.
        </p>
      </Section>

      <Section title="The marketplace survey">
        <p>
          The survey is optional. It asks about the herbal products you&rsquo;re interested in, how often you buy them,
          what matters to you, price ranges and where you shop now. It doesn&rsquo;t ask about your health, and we ask you
          not to include health conditions, medications or other medical information in any write-in answer.
        </p>
        <p>
          If you take the survey right after joining the waitlist, or from the link in our welcome email, your answers are
          linked to your waitlist sign-up. Otherwise they&rsquo;re saved without any contact details.
        </p>
        <p>
          We use survey answers to plan the marketplace. We may share overall results, such as &ldquo;40% of
          respondents chose chamomile&rdquo; or the number of people on the waitlist, with partners, investors or grant
          reviewers. Those figures never include anyone&rsquo;s email address, name or individual answers.
        </p>
      </Section>

      <Section title="Cookies and browser storage">
        <ul className="list-disc pl-6">
          <li>
            <strong>hs_survey</strong>: set only after you join the waitlist or confirm your email, so the optional
            survey can be linked to your sign-up. It holds a random code (not your email address) and expires after 30
            days.
          </li>
          <li>
            <strong>Campaign details</strong>: if you arrive from a link with campaign tags, your browser remembers
            those tags and the referring site for the current tab only, so a sign-up can record where it came from. They
            are deleted when you close the tab.
          </li>
        </ul>
        <p>We don&rsquo;t use advertising cookies or tracking pixels.</p>
      </Section>

      <Section title="Who we share information with">
        <p>
          <strong>We never sell or rent your information.</strong> We share it only with the service providers that run
          the site for us, and only so they can do that work:
        </p>
        <ul className="list-disc pl-6">
          <li>Vercel, which hosts the website and provides our analytics;</li>
          <li>Neon, which hosts our database;</li>
          <li>Resend, which delivers our emails.</li>
        </ul>
        <p>We may also disclose information if the law requires it.</p>
      </Section>

      <Section title="How long we keep it">
        <p>
          We keep your sign-up details for as long as you&rsquo;re subscribed. When you unsubscribe, we keep a record of
          your address and the date so we don&rsquo;t email you again by mistake. If you never confirm your address, we
          may delete the sign-up. You can ask us to delete your information at any time.
        </p>
      </Section>

      <Section title="Your choices">
        <ul className="list-disc pl-6">
          <li>
            Every email we send has an &ldquo;Email preferences or unsubscribe&rdquo; link. You can stop the launch
            notice, the newsletter, or everything, in one click.
          </li>
          <li>
            To see, correct or delete the information we hold about you, email{" "}
            <a href={`mailto:${BUSINESS_EMAIL}`} className="underline underline-offset-2 hover:text-[var(--highlight)]">
              {BUSINESS_EMAIL}
            </a>
            . We&rsquo;ll reply within 30 days.
          </li>
        </ul>
      </Section>

      <Section title="Children">
        <p>
          Herbs Search is not intended for children under 13, and we don&rsquo;t knowingly collect information from them.
          If you think a child has signed up, please contact us and we&rsquo;ll delete it.
        </p>
      </Section>

      <Section title="Changes and contact">
        <p>
          If we change how we use your information, we&rsquo;ll update this page and its date. For anything about your
          privacy, contact us at{" "}
          <a href={`mailto:${BUSINESS_EMAIL}`} className="underline underline-offset-2 hover:text-[var(--highlight)]">
            {BUSINESS_EMAIL}
          </a>
          , call <a href={`tel:${BUSINESS_PHONE.tel}`} className="whitespace-nowrap underline underline-offset-2">{BUSINESS_PHONE.display}</a>, or
          write to {BUSINESS_NAME}, {BUSINESS_ADDRESS_ONE_LINE}. You can also use our{" "}
          <Link href="/contact" className="underline underline-offset-2 hover:text-[var(--highlight)]">
            contact page
          </Link>
          .
        </p>
      </Section>
    </main>
  );
}
