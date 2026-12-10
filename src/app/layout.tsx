import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Sora } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/ui/Header";
import { getEducation, getProfile } from "@/lib/content";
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
        <style
          dangerouslySetInnerHTML={{
            __html: `html:not([data-reduced-motion]) [data-hero][data-hero-phase="boot"] .hero-run-log,html:not([data-reduced-motion]) [data-hero][data-hero-phase="paint"] .hero-run-log,html:not([data-reduced-motion]) [data-hero][data-hero-phase="diff"] .hero-run-log,html:not([data-reduced-motion]) [data-hero][data-hero-phase="wave"] .hero-run-log,html:not([data-reduced-motion]) [data-hero][data-hero-phase="reloaded"] .hero-run-log{opacity:1}html:not([data-reduced-motion]) [data-hero][data-hero-phase="boot"] .hero-widget,html:not([data-reduced-motion]) [data-hero][data-hero-phase="boot"] .widget-name,html:not([data-reduced-motion]) [data-hero][data-hero-phase="paint"] .hero-widget,html:not([data-reduced-motion]) [data-hero][data-hero-phase="paint"] .widget-name{outline:1px solid #3ec8ff;outline-offset:2px;box-shadow:inset 0 0 0 3px rgb(201 180 74 / 0.22)}`,
          }}
        />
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
          `}</style>
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header name={profile.name} />
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var m=matchMedia("(prefers-reduced-motion: reduce)").matches;var skip=sessionStorage.getItem("hero-intro-skip")==="1";var hash=location.hash!=="";var doc=document.documentElement;if(m||skip||hash)doc.setAttribute("data-reduced-motion","");var hero=document.querySelector("[data-hero]");if(!hero)return;if(m||skip||hash){hero.setAttribute("data-hero-phase","idle");}else{hero.setAttribute("data-hero-phase","boot");}}catch(e){}})();`,
          }}
        />
      </body>
    </html>
  );
}
