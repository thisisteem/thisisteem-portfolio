# Concept "Hot Reload" v0.3 (approved by the owner)

Owner: Chakphet Phachanawan. English-only portfolio selling him to recruiters for Mobile / Flutter / Frontend roles, available from 1 Jan 2027.
Wireframe (visual reference): https://cursor.com/canvas/store-18e98741-04f4-4a51-9f33-35ebdbb53535/eb6bf063-0517-4b30-a0c8-0451ec7db04c

## FOCUS RULE (owner's firm rule)
The portfolio content is the point. Extras must never distract. Priority: content > CTA > transition > easter egg.
Calm reading zones inside each section; prefers-reduced-motion = static site.

## Look
Dark theme only. Dark navy background, Flutter-blue / cyan accent. 8px grid. 2 fonts: one display + one mono (next/font). AA contrast.

## Sections (in order)
1. Hero: one-line pitch, name, role, photo, CTAs (View work, Download CV, Quick view). Starts in "debug paint" look (widget outlines) then a "hot reload" flash reveals the finished hero.
2. Selected projects: scannable cards; first line = role · stack · outcome. Images in device frames (phone/browser). Card -> dialog with case study (problem, role, stack, outcome, links, screens). Deep link per project (/#sta-friends); back button closes dialog.
3. Featured case study STA Friends: sticky CSS-3D phone that swaps screens while the text scrolls. On mobile: swipe carousel (CSS scroll-snap). STA images are store promo images -> label them "Store promo".
4. Experience: styled as a CI/CD pipeline (each role = a pipeline stage/job). CP Match (NDA) -> text only.
5. Skills.
6. Contact + CV download, styled as a release: "v2027.1 — available from Jan 2027".

## Journey layer
- Status strip like a run console: "Running STA Friends… 2/6".
- End of each section: small teaser of the next.
- Hero-style shared-element seam transitions between sections.
- Original widget-box mascot in the margin (NOT Dash, not Google assets).

## Easter eggs (lazy-loaded, never block content)
- 7 hidden "bugs" across the page; nav counter; all 7 -> "Release build" achievement. Progress in localStorage.
- Konami code -> pixel-art mode.
- Press ~ -> terminal; `flutter doctor` prints a fun real-facts summary.
- Achievement toasts. Debug paint toggle.
- An "Extras" toggle to turn the whole layer off.

## Desktop cursor
Native arrow stays + trailing cyan follower ring. Ring changes by target: "View" on project cards, ← → on the phone, crosshair on bugs. With debug paint on: Inspector-style size label. Click = Material ripple. Off on touch devices and reduced motion.

## UX decisions
1. Quick view button -> resume-style summary page/section.
2. Content renders before animation; extras lazy-load; 3D phone is CSS 3D. Lighthouse 90+ on mobile.
3. Mobile first: swipe carousel, tap targets >= 44px, nothing hover-only.
4. Scannable cards, device frames, low-res images stay small.
5. A11y: AA, full keyboard, works with JS off.
6. Shareable: deep links, back closes dialog, localStorage bug counter, Hot Reload OG image.
7. Design system: 8px grid, 2 fonts, tokens in Tailwind config.

## Hard content rules
- Facts only from facts.md. Never invent metrics, clients, quotes.
- CP Match: NDA. Never write "WePOS", no screens. Text only (offline-first Flutter POS, contract, Jan 2026–present).
- STA Friends: only public number allowed is "100K+ downloads on Google Play". No ratings, no internal numbers.
- Phone number must not appear anywhere in HTML. Email chakphet.ph@gmail.com is fine. CV PDF ships as-is.
- No analytics, trackers, or paid services.
