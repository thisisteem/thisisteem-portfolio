# Chakphet Phachanawan — portfolio

Static personal site for Mobile / Flutter / Frontend roles. Next.js App Router, TypeScript, Tailwind. Builds to HTML in `out/` and can sit on any static host.

## Scripts

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint
pnpm typecheck
pnpm format
pnpm build        # writes ./out
```

Preview the export with any static server, for example:

```bash
pnpm build
npx --yes serve out
```

## Content

| Path                   | Role                                                                              |
| ---------------------- | --------------------------------------------------------------------------------- |
| `docs/facts.md`        | Source of truth used to fill the typed files                                      |
| `docs/concept-v0.3.md` | Approved design concept and hard content rules                                    |
| `src/content/`         | Typed data: `profile.ts`, `projects.ts`, `experience.ts`, `skills.ts`, `types.ts` |
| `src/lib/content.ts`   | Only access layer the UI may import                                               |
| `src/lib/site.ts`      | Placeholder `SITE_URL` for canonical / OG / JSON-LD / sitemap                     |

Do not invent metrics, clients, quotes, or a phone number in HTML. CP Match is NDA (no "WePOS", no screens). STA Friends may state "100K+ downloads on Google Play" only.

## Layout

- `src/app/` — layout, page, metadata, robots, sitemap
- `src/components/sections/` — Hero, Projects, STA Friends, Experience, Skills, Contact
- `src/components/ui/` — shared layout primitives
- `src/features/` — empty placeholders (cursor, easter eggs, terminal)
- `public/projects/<slug>/` — WebP screens
- `public/cv.pdf`, `public/profile-800.webp`, `public/profile-square.jpg`

Hosting is not decided. Update `SITE_URL` in `src/lib/site.ts` before a real deploy.
