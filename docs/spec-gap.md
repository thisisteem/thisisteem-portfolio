# Spec gap: concept v0.3 vs main

Audit of `docs/concept-v0.3.md` plus the approved wireframe
[Portfolio wireframe v0.3: Hot Reload concept](https://cursor.com/canvas/store-18e98741-04f4-4a51-9f33-35ebdbb53535/eb6bf063-0517-4b30-a0c8-0451ec7db04c)
against what `main` actually renders (`src/app/page.tsx` and the files cited).

Statuses: **Done** / **Partial** / **Missing** / **Deviates**.
**After** is filled as this PR closes each row. Hard-rule wins and ambiguities are in the notes.

## Conflicts (concept vs wireframe vs hard rules)

| Conflict | Ruling used |
|---|---|
| `concept-v0.3.md` lists Selected projects before STA Friends; the wireframe, status strip (`Running STA Friends… 2/6` then `Running projects… 3/6`), and the named morphs (flash → STA phone, phone → first thumbnail) put STA Friends next after Hero. | Follow the wireframe. That is the reading that makes the Hot Reload seams work. |
| Wireframe STA mobile bullet says the phone pins at the top; UX decision 3 and the concept say a CSS scroll-snap swipe carousel. | Keep the carousel. |
| Wireframe skills / `flutter doctor` name Riverpod and React. `docs/facts.md` does not. | Do not invent. Omit. See Needs owner. |
| Wireframe Experience: CP Match “Jan 2026 – present”. Facts: Jan 2026 – Dec 2026. | Facts. |
| Concept Hero includes a photo; wireframe Hero does not (photo is on Release). | Photo in both Hero and Release. |
| Role line: wireframe “Mobile Developer · Flutter”; facts/profile target Mobile / Flutter / Frontend. | Keep `src/content/profile.ts`. |
| Wireframe has six journey sections. Main also had Education and Activities as extra sections. | Fold education into the University pipeline stage; keep Activities as a compact block after the pipeline (not a 7th journey step). Resume still lists education. |
| Design tokens: concept says “Tailwind config”; the app uses Tailwind 4 `@theme` in `src/app/globals.css`. | Keep `@theme` (this stack has no `tailwind.config`). |
| Status strip on mobile could cover CTAs. Hard rule: never cover content/nav/CTAs. | Show the strip on all breakpoints, reserve bottom padding, `pointer-events: none`. |

## Needs owner

Facts not in `docs/facts.md`, so they stay out of the site:

- Riverpod as a skill or `flutter doctor` line (wireframe only).
- React as a named skill (Next.js is listed; React is not).
- Per-project dates (facts: unknown — keep hidden).
- Whether CP Match may be described as “present” rather than through Dec 2026.

## Gap table

| ID | Concept item | Before | After | File refs (audit) | Notes |
|---|---|---|---|---|---|
| F1 | Content > CTA > transition > easter egg; extras never cover content/nav/CTAs | Partial | Done | `src/features/easter-eggs/Eggs.tsx`, `src/app/globals.css` | Bugs sit on sections; extras HUD hidden until first find. |
| F2 | Calm reading zones; motion at seams/enter only | Partial | Done | `src/features/motion/MotionLayer.tsx` | Whole-section `is-flash` overlay; no seam morphs. |
| F3 | `prefers-reduced-motion` = static | Partial | Done | `src/app/globals.css`, `MotionLayer.tsx` | Intro and cursor off; some transforms remain until CSS catch-all. |
| F4 | Above the fold in ~5s: name, role, availability, two buttons; hero motion ~1.5s, skippable, never blocks | Partial | Done | `src/components/sections/Hero.tsx` | Also has photo, pitch, third CTA (Quick view). Skip intro exists. ~1280ms. |
| F5 | Eggs silent; no tutorial/popup | Partial | Done | `Eggs.tsx` | No tutorial. HUD only after first bug. |
| F6 | Readable with no interaction and with JS off | Partial | Done | `src/app/layout.tsx` noscript | Content is HTML. Hero HTML starts at phase 0; noscript strips outlines. |
| F7 | Dark navy, Flutter-blue/cyan, 8px grid, 2 fonts via next/font, AA | Partial | Done | `layout.tsx`, `globals.css` | Fonts/tokens done (Sora + IBM Plex Mono). Grid informal. AA not lab-checked in this audit. |
| S1 | Section order: Hero → STA Friends → Projects → Experience → Skills → Release | Deviates | Done | `src/app/page.tsx` | Was Hero → Projects → STA → Experience → Skills → Education → Activities → Contact. |
| S2 | Hero: one-line pitch, name, role, photo, CTAs View work / Download CV / Quick view | Done | Done | `Hero.tsx`, `src/content/profile.ts` | Quick view also in nav. |
| S3 | Hero starts in debug-paint widget outlines, hot-reload flash reveals finished hero | Partial | Done | `Hero.tsx`, `globals.css`, `MotionLayer.tsx` | Phases 0–3 and name snap exist. No HUD. Flash is a faint section wash, not the named seam. |
| S4 | Debug paint switch outlines every layout box site-wide | Partial | Done | `Eggs.tsx`, `globals.css` `html[data-debug-paint]` | Works, but the switch is buried until the first egg. |
| S5 | Reduced motion: hero jumps to final state | Done | Done | `globals.css`, `MotionLayer.tsx` | |
| S6 | Hero: no bug above the fold | Deviates | Done | `src/features/easter-eggs/storage.ts` | Bug `#hero` is in the hero gutter. |
| S7 | Hero HUD `state: layout boxes / boxes snapped / hot reload / rendered` | Missing | Done | — | Wireframe only. |
| S8 | Selected projects: groups Work / Freelance / Internship / University; university compact | Done | Done | `src/lib/content.ts`, `Projects.tsx` | |
| S9 | First line of each card = role · stack · outcome | Partial | Done | `ProjectCard.tsx`, `getProjectCardLine` | Full cards yes; compact university cards show role only. |
| S10 | Images in phone/browser frames; low-res stay small | Partial | Done | `DeviceFrame.tsx`, `projects.ts` | LightRemit / VM KKU / Virtual Run chrome is `plain`. |
| S11 | Card opens dialog: problem, role, stack, outcome, links, screens | Partial | Done | `CaseStudyBody.tsx`, `CaseStudyDialog.tsx` | Extra Scope/Features. Role block only if `roleDetail`. |
| S12 | Deep link `/#sta-friends`; back closes dialog | Done | Done | `CaseStudyDialog.tsx`, `e2e/smoke.spec.ts` | Featured section id is `sta-friends-case-study` so the hash can own the dialog. |
| S13 | CP Match as NDA text-only project card (no screens, never WePOS) | Missing | Done | `projects.ts` | Only in Experience. |
| S14 | STA Friends is the featured case, not a duplicate Work card | Deviates | Done | `Projects.tsx` | STA Friends is both featured and a Work card. |
| S15 | Desktop work row; freelance/internship side cards; hover lift | Partial | Done | `Projects.tsx` | 2-col grid; no lift. |
| S16 | Dialog on mobile is a bottom sheet; bug in dialog corner | Deviates | Done | `globals.css` `.case-dialog` | Full-viewport dialog; no dialog bug. |
| S17 | Featured STA: sticky CSS-3D phone, four chapters, screens swap on scroll | Partial | Done | `StaFriends.tsx`, `StaFriendsStory.tsx`, `sta-friends.ts` | Phone + 3D exist. Five chapters, different titles. |
| S18 | Active chapter full strength, others dim | Missing | Partial | `StaFriendsStory.tsx` | AA wins: current chapter uses a left accent rail. Inactive chapters stay full-opacity so body/accent pass axe. |
| S19 | 100K+ downloads on Google Play badge pops from the phone | Missing | Done | — | Number exists only as a fifth chapter title. |
| S20 | STA images labeled “Store promo” | Done | Done | `StaFriends.tsx`, `Screenshot.tsx` | |
| S21 | Mobile STA: swipe carousel, next slide peeks, 44px targets | Partial | Done | `globals.css` `.sta-story[data-mode=carousel]` | Snap carousel and 44px dots exist; slides are 100% wide (no peek). |
| S22 | Store buttons close the STA section | Partial | Done | `StaFriends.tsx` | Only on the last step. |
| S23 | Experience as CI/CD pipeline: University → AI9 → Freelance → Hugeman → CP Match | Partial | Done | `Experience.tsx`, `experience.ts` | Vertical list, reverse chronological, labels differ. |
| S24 | Horizontal track on desktop, vertical on mobile; line fills on scroll; ✓ / running / queued | Missing | Done | `Experience.tsx` | Static `passed`/`running` only. |
| S25 | Skills: three groups Mobile, Web, Tooling & CI; chips, no bars | Deviates | Done | `skills.ts`, `Skills.tsx` | Four groups (Mobile, Web, Shipping & CI, Tooling). |
| S26 | Chips tick in group by group on enter | Missing | Done | `Skills.tsx` | |
| S27 | Release: `v2027.1` tag, photo, big Download CV, email/GitHub/LinkedIn | Partial | Done | `Contact.tsx` | Has release line and links. No photo. Button not large. |
| S28 | Education as its own journey section | Deviates | Done | `Education.tsx`, `page.tsx` | Extra section. Fold into University stage. |
| S29 | Activities as its own journey section | Deviates | Done | `Activities.tsx`, `page.tsx` | Extra section. Keep as a compact block, not a strip step. |
| J1 | Status strip wording/order: Running hero… 1/6 → STA Friends… 2/6 → projects… 3/6 → experience… 4/6 → skills… 5/6 → Release v2027.1 ✓ 6/6 | Deviates | Done | `MotionLayer.tsx` `JOURNEY` | STA was 3/6, projects 2/6. Hidden until first scroll (good). Desktop-only. |
| J2 | Strip hidden until first scroll, then pins | Done | Done | `MotionLayer.tsx` | |
| J3 | End-of-section teaser of the next heading | Missing | Done | — | |
| J4 | Seam: hot-reload flash runs down the margin and powers on the STA phone | Missing | Done | — | |
| J5 | Seam: phone screen shrinks into the first project thumbnail | Missing | Done | — | First Work card with a screen is LightRemit (CP Match is NDA). |
| J6 | Seam: last card outline draws into the pipeline track | Missing | Done | — | |
| J7 | Seam: last ✓ drops and skill chips tick in | Missing | Done | — | |
| J8 | Seam: chips fold into the v2027.1 tag | Missing | Done | — | |
| J9 | Original widget-box mascot in the margin (not Dash); poses point/carry/walk/lift/flag | Missing | Done | — | |
| J10 | Mascot waits, then enters after first scroll | Missing | Done | — | |
| E1 | 7 hidden bugs in wireframe slots (STA, projects grid, dialog, two on experience, skills, release). None above the fold. | Deviates | Done | `storage.ts` `BUGS` | Was hero, projects, sta, experience, skills, education, contact. |
| E2 | Nav counter after first squash: `Bugs fixed n/7` | Partial | Done | `Eggs.tsx` | Copy is `bugs n/7`. HUD hidden until first find. |
| E3 | All 7 → Release build; progress in localStorage | Done | Done | `storage.ts`, `Eggs.tsx` | |
| E4 | Konami → pixel-art mode | Done | Done | `Eggs.tsx`, `globals.css` `html[data-pixel]` | |
| E5 | `~` terminal; `flutter doctor` prints a facts-only checklist | Partial | Done | `commands.ts` | Extra commands are fine. Copy does not match the wireframe checklist (and must not add Riverpod/React). |
| E6 | Achievement toasts: debug paint, finished case study, Release build; gone after 3s | Partial | Done | `Eggs.tsx` | Missing “finished the case study”. Extra toasts exist. |
| E7 | Debug paint toggle in nav | Partial | Done | `Eggs.tsx`, `Header.tsx` `#egg-slot` | Only after first egg. |
| E8 | Extras toggle turns the whole layer off | Partial | Done | `Eggs.tsx` | Same. |
| E9 | Release-build confetti | Missing | Done | — | |
| E10 | Eggs lazy-load after idle; never block content | Done | Done | `EggLayer.tsx` | |
| C1 | Native arrow + trailing cyan ring | Partial | Done | `CursorRing.tsx` | Ring exists; trail is a 120ms transform. |
| C2 | Ring: View on project cards, ← → on STA phone, crosshair on bugs | Done | Done | `CursorRing.tsx` | |
| C3 | Debug paint: Inspector-style `Card w×h` (name + size) | Partial | Done | `CursorRing.tsx` | Size only, no widget name. |
| C4 | Click = Material ripple | Done | Done | `CursorRing.tsx` | |
| C5 | Off on touch and reduced motion; never covers text; load after idle | Done | Done | `MotionLayer.tsx`, `globals.css` | |
| U1 | Quick view in nav → `/resume`; skips extras | Done | Done | `Header.tsx`, `src/app/resume/page.tsx` | EggLayer is home-only. |
| U2 | HTML first; overlays; extras after idle; CSS 3D not WebGL | Done | Done | `Hero.tsx`, `StaPhoneFrame.tsx`, `MotionRoot.tsx` | |
| U3 | Mobile first: 44px targets, nothing hover-only | Partial | Done | `globals.css` `.tap` | Hover lift was missing (must not be the only affordance). |
| U4 | Shareable: deep links, back closes dialog, localStorage bugs, Hot Reload OG 1200×630 | Partial | Done | `opengraph-image.tsx` | OG is Hot Reload boxes without the wireframe phone. |
| U5 | Tokens in the design system (8px, 2 fonts, dark only) | Done | Done | `globals.css` `@theme` | |
| H1 | Facts only from `src/content/` / `facts.md` | Done | Done | `src/content/*` | |
| H2 | Never write WePOS; CP Match text only | Done | Done | `experience.ts` | Still add the NDA card without the internal name. |
| H3 | STA Friends only public number: 100K+ downloads on Google Play | Done | Done | `projects.ts`, `sta-friends.ts` | |
| H4 | Phone number never in HTML/JS/CSS | Done | Done | grep at audit | Re-check `out/` after this PR. |
| H5 | No analytics/trackers/paid services | Done | Done | `package.json`, `layout.tsx` | |
| H6 | Email `chakphet.ph@gmail.com`; ship `public/cv.pdf` as-is | Done | Done | `profile.ts` | |
| H7 | Static export; `"use client"` only in `src/features/` | Done | Done | `next.config.ts` | Keep new islands under `src/features/`. |
| H8 | `motion` lib only if lazy-loaded; no GSAP/Three/Lenis/carousel/state/UI kits | Done | Done | `package.json` | Stay on CSS + existing islands. No new libs. |


## Leftover after this PR

Nothing **Missing**. One **Partial**:

- **S18** — inactive STA chapters are not dimmed. Dimming dropped accent below AA (2.85:1). Current chapter uses a left accent rail instead.

## Ambiguous readings used

- First project morph target is LightRemit (first Work card with a screen; CP Match is NDA).
- Extra Education/Activities home sections folded: education into the University pipeline stage; activities as a compact block after the pipeline (not a 7th strip step).
- Status strip shows on mobile with reserved bottom padding (`pointer-events: none`).
- STA chapter 1 title: wireframe said “Trading & realtime prices”; first chapter is **Trading & rubber prices** in `src/content/sta-friends.ts` (facts cover rubber price updates, not “realtime”).
