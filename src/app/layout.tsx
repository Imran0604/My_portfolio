import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import { ViewTransition } from "react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { site } from "@/content/site";
import "./globals.css";

const plex = IBM_Plex_Sans({ variable: "--font-plex", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["500", "600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.role}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} — ${site.role}`,
    description: "Robots deployed for industry, a national robotics title, an IEEE publication, and full-stack platforms in production.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#101113" };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  jobTitle: site.role,
  url: site.url,
  image: `${site.url}/img/portrait.webp`,
  alumniOf: "Bangladesh University of Professionals",
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: browser extensions (ColorZilla, Grammarly, password managers…)
    // add attributes to <html>/<body> before React loads. This ignores only those two
    // elements' own attributes; mismatches inside the page are still reported.
    <html lang="en" className={`${plex.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh" suppressHydrationWarning>
        <a
          href="#main"
          className="fixed -top-12 left-4 z-50 rounded-md bg-accent px-3.5 py-2 font-medium text-ink focus:top-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        {/* Page crossfade on navigation (View Transitions API; no-op where unsupported) */}
        <ViewTransition default="page">
          <main id="main">{children}</main>
        </ViewTransition>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
