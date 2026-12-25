"use client";

import { useFormStatus } from "react-dom";

/** Greys out while working, so a second click can't start a second send. */
export function SubmitButton({ children, busy, className }: { children: string; busy: string; className: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={`${className} disabled:cursor-wait disabled:opacity-60`}>
      {pending ? busy : children}
    </button>
  );
}
