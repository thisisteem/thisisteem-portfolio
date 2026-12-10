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
pnpm test:e2e     # Playwright smoke against ./out (run build first)
```

Preview the export with any static server, for example:

```bash
pnpm build
npx --yes serve out
```

## Content

| Path                   | Role                                                                                                                                   |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `docs/facts.md`        | Source of truth used to fill the typed files                                                                                           |
| `docs/concept-v0.4.md` | Approved motion/interaction concept (v0.3 content still applies)                                                                       |
| `src/content/`         | Typed data: profile, projects, experience, skills, education                                                                           |
| `src/lib/content.ts`   | Only access layer the UI may import                                                                                                    |
| `src/lib/site.ts`      | `SITE_URL` for canonical / OG / JSON-LD / sitemap. Placeholder `https://example.com` until `NEXT_PUBLIC_SITE_URL` is set at build time |

Do not invent metrics, clients, quotes, or a phone number in HTML. CP Match is NDA (no product name, no screens). STA Friends may state "100K+ downloads on Google Play" only.

## Layout

- `src/app/` — home, `/resume`, `/projects/[slug]`, metadata, robots, sitemap
- `src/components/sections/` — Hero, Projects, STA Friends, Experience, Skills, Education, Activities, Contact
- `src/components/ui/` — layout primitives, device frames, buttons
- `src/features/case-study/` — dialog island (hash deep links; static pages work without JS)
- `public/projects/<slug>/` — WebP screens
- `public/cv.pdf`, `public/profile-800.webp`, `public/profile-square.jpg`

Hosting is not decided. Set `NEXT_PUBLIC_SITE_URL` (no trailing slash) at build time before a real deploy; it is the single origin used for canonical, Open Graph, JSON-LD, robots, and sitemap. The fallback remains `https://example.com`.
