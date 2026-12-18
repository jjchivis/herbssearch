"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { trackEvent, type WaitlistEvent } from "@/lib/waitlist/client";

/** Sends one analytics event when the page opens. */
export function TrackOnView({ event, props = {} }: { event: WaitlistEvent; props?: Record<string, string> }) {
  useEffect(() => {
    trackEvent(event, props, window.location.pathname);
    // Fire once per page view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

/** A link that records waitlist_cta_clicked with where it was clicked. */
export function WaitlistCtaLink({
  href,
  location,
  className,
  children,
}: {
  href: string;
  location: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={className} onClick={() => trackEvent("waitlist_cta_clicked", { location }, location)}>
      {children}
    </Link>
  );
}
