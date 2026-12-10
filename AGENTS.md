<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Portfolio agent rules

Approved concept: `docs/concept-v0.4.md` (motion; content/look from v0.3 unless overridden). Source facts: `docs/facts.md`. Typed site data: `src/content/`. UI reads content only through `src/lib/content.ts`.

## Content

- Facts only from `src/content/` (filled from `docs/facts.md`). Never invent metrics, clients, quotes, dates, store URLs, or social profiles.
- CP Match is NDA: never write "WePOS", no screens, text only.
- STA Friends: the only public number allowed is "100K+ downloads on Google Play". No ratings. No internal numbers. STA images are store promos — label them "Store promo".
- Phone number must never appear in HTML (including `tel:` links). Email `chakphet.ph@gmail.com` is fine. Ship `public/cv.pdf` as-is.
- Site copy is professional English, recruiter-skimmable, no buzzwords.
- No hardcoded person/project copy in components. Pass data from `src/lib/content.ts`.

## Product

- Static export only (`output: 'export'`, `images.unoptimized: true`). No Vercel-only features. No analytics, trackers, or paid services.
- Server Components by default. `"use client"` only for interactive islands in `src/features/`.
- `next/font` + metadata API. `@/` path alias.
- Dark theme only. Design tokens live in `src/app/globals.css` `@theme`.
- Respect `prefers-reduced-motion`.
- Priority: content > CTA > transition > easter egg. Extras must never distract from content.
- Placeholder site URL lives in `src/lib/site.ts` only. Do not scatter hostnames.

## Git

- Never merge to main. Never push to main. Never deploy from this repo unless a later task says so.
