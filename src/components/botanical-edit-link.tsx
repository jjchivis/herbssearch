"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const noUpdates = () => () => {};

/**
 * Menu tab that stays hidden until the first issue is out. Most pages are
 * built ahead of time, so the visitor's browser checks the date as well;
 * otherwise the tab would only appear after the next site update.
 */
export function BotanicalEditLink({ opensAt, open, className }: { opensAt: number; open: boolean; className: string }) {
  const show = useSyncExternalStore(noUpdates, () => open || Date.now() >= opensAt, () => open);
  if (!show) return null;
  return (
    <Link href="/the-botanical-edit" className={className}>
      The Botanical Edit
    </Link>
  );
}
