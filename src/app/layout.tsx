import type { Metadata } from "next";
import { Cormorant, Archivo, IBM_Plex_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AttributionCapture } from "@/components/marketplace/attribution-capture";
import { SiteAnalytics } from "@/components/marketplace/site-analytics";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const cormorant = Cormorant({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const archivo = Archivo({
  variable: "--font-sans",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  // Canonical links and share images use the public www address, even on
  // preview copies of the site.
  metadataBase: new URL(SITE_URL),
  // Page titles end with the brand name; the "Discover the Power of Plants"
  // tagline stays on the page itself (header, homepage, footer).
  title: {
    default: "Herbs Search",
    template: "%s | Herbs Search",
  },
  description:
    "A botanical discovery platform for researching herbs and plants — their traditional uses, properties, and safety information.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${archivo.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--background)] text-[var(--foreground)]">
        <SiteHeader />
        <div className="flex flex-1 flex-col">{children}</div>
        <SiteFooter />
        {/* Vercel Web Analytics: counts page views and visitors (no cookies). */}
        <SiteAnalytics />
        <AttributionCapture />
      </body>
    </html>
  );
}
