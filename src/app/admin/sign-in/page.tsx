import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { adminEnabled, isAdmin } from "@/lib/waitlist/admin-auth";
import { EmailPage, primaryButton } from "@/components/marketplace/email-page";
import { adminSignIn } from "../actions";

export const metadata: Metadata = { title: "Admin sign-in", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminSignInPage({ searchParams }: PageProps<"/admin/sign-in">) {
  if (!adminEnabled()) notFound();
  const { error, next } = await searchParams;
  const target = typeof next === "string" && next.startsWith("/admin/") ? next : "/admin/marketplace";
  if (await isAdmin()) redirect(target);

  return (
    <EmailPage eyebrow="Administrators only" title="Sign in to the dashboard">
      <form action={adminSignIn} className="flex flex-col gap-4 text-left">
        <input type="hidden" name="next" value={target} />
        <label htmlFor="admin-password" className="text-sm font-medium text-[var(--foreground)]">
          Dashboard password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          aria-describedby={error ? "admin-error" : undefined}
          className="w-full rounded-full border border-[var(--border)] bg-white/70 px-5 py-3 text-[15px] text-[var(--foreground)] outline-none focus:border-[var(--highlight)] focus:ring-2 focus:ring-[var(--highlight)]/25 dark:bg-white/5"
        />
        {error && (
          <p id="admin-error" role="alert" className="text-sm font-medium text-[var(--caution)]">
            {error === "busy" ? "Too many attempts. Please wait 15 minutes and try again." : "That password isn't right."}
          </p>
        )}
        <button type="submit" className={`${primaryButton} self-center`}>
          Sign in
        </button>
      </form>
    </EmailPage>
  );
}
