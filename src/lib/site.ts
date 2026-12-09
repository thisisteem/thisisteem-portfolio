const FALLBACK_SITE_URL = "https://example.com";

function configuredSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? FALLBACK_SITE_URL;
  return raw.replace(/\/$/, "");
}

/** Canonical origin. Placeholder until the owner sets NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = configuredSiteUrl();
export const SITE_NAME = "Chakphet Phachanawan";

export const NAV_ITEMS = [
  { href: "/#projects", label: "Work" },
  { href: "/#sta-friends-case-study", label: "STA Friends" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
] as const;

export const QUICK_VIEW = { href: "/resume", label: "Quick view" } as const;
