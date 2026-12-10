const FALLBACK_SITE_URL = "https://example.com";

function configuredSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? FALLBACK_SITE_URL;
  return raw.replace(/\/$/, "");
}

/** Canonical origin. Placeholder until the owner sets NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = configuredSiteUrl();
export const SITE_NAME = "Chakphet Phachanawan";

export const NAV_ITEMS = [
  { hash: "sta-friends-case-study", label: "STA Friends" },
  { hash: "projects", label: "Work" },
  { hash: "experience", label: "Experience" },
  { hash: "skills", label: "Skills" },
  { hash: "contact", label: "Contact" },
] as const;

export function navItemHref(hash: string, pathname: string) {
  const onHome = pathname === "/" || pathname === "";
  return onHome ? `#${hash}` : `/#${hash}`;
}

export const QUICK_VIEW = { href: "/resume", label: "Quick view" } as const;
