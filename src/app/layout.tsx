import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Sora } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/ui/Header";
import { SiteBackground } from "@/components/ui/SiteBackground";
import { SiteBgRoot } from "@/features/motion/SiteBgRoot";
import { getEducation, getProfile } from "@/lib/content";
import {
  HERO_CRITICAL_CSS,
  HERO_DOC_BOOT_SCRIPT,
} from "@/lib/hero-critical-css";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#070d1a",
  viewportFit: "cover",
};

const profile = getProfile();
const education = getEducation();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description: profile.pitch,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.pitch,
    url: SITE_URL,
    siteName: profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: profile.pitch,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: profile.email,
  url: SITE_URL,
  sameAs: [profile.linkedin.href, profile.github.href],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: education.school,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-dvh bg-navy font-display text-ink antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `${HERO_DOC_BOOT_SCRIPT}try{document.documentElement.classList.add("js");}catch(e){}`,
          }}
        />
        <style dangerouslySetInnerHTML={{ __html: HERO_CRITICAL_CSS }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-reduced-motion","");}catch(e){}})();`,
          }}
        />
        <noscript>
          <style>{`
            .hero-skip, .run-pill, .hero-run-log, .hero-code-card, .hero-keycap, .hero-wave, .lint-issue, .morph-ghost, .widget-confetti, .debug-scan, .debug-tooltip, .flutter-counter { display: none !important; }
            main > section.is-pending { transform: none !important; }
            [data-hero] .hero-letter { transform: none !important; filter: none !important; }
            [data-hero] .hero-widget { outline: none !important; box-shadow: none !important; }
            [data-hero] .widget-outline::before, [data-hero] .widget-outline::after { content: none !important; }
            .pipeline-state { display: none !important; }
            .pipeline-rerun { display: none !important; }
            .pipeline-passed { visibility: visible !important; opacity: 1 !important; padding: 0.65rem 0.85rem !important; border-color: #4ade80 !important; }
          `}</style>
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteBackground />
        <SiteBgRoot />
        <Header name={profile.name} />
        {children}
      </body>
    </html>
  );
}
