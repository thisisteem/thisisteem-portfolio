# Concept "Hot Reload" v0.4: motion and interaction

Replaces the motion, cursor and easter-egg parts of `docs/concept-v0.3.md`. Content, sections, look, hard content rules and UX decisions in v0.3 still apply unless changed here.
Wireframe + clickable prototype: https://cursor.com/canvas/store-18e98741-04f4-4a51-9f33-35ebdbb53535/eb6bf063-0517-4b30-a0c8-0451ec7db04c
Ambition reference (level only, nothing copied): Phurin's Fancy mode, https://phurin-portfolio-2026.web.app/?mode=fancy

Owner decisions (10 Dec 2026) are applied in this document. They override the draft where they conflict.

## Why v0.4 (owner feedback, 10 Dec 2026)

1. Cursor ring causes motion sickness. 2. Debug paint is not fancy enough. 3. Too few tricks. 4. No standout animation. 5. Terminal, Pixel and Extras feel like nothing changes. 6. Remove terminal. 7. Remove pixel mode. 8. Only two modes: Quick view and the default animated mode. 9. Hot reload must be much more spectacular.

## The big idea

The default mode is "the site running as a Flutter app in debug mode". It has one consistent vocabulary, used everywhere:

- **Debug paint**: widget boxes, padding hatch, size labels (Flutter `debugPaintSizeEnabled`).
- **Hot reload wave**: a cyan scan line that sweeps a region; behind it boxes turn into finished UI. The signature move.
- **State preserved**: things you touched stay as they were after a reload (the core Flutter hot-reload promise).
- **Analyzer**: the 7 bugs are now lint issues; fixing all = `flutter analyze` "No issues found!".
- **Release build**: the page ends by building the release (v2027.1).

Phurin's world is a living ocean. Ours is a live dev session. Same ambition, our own story.

Smoothness is the top priority: the default mode should feel as smooth as a high-end motion site. There is no JS / library / bundle-size cap and Lighthouse is not a constraint. Still: no cursor-following effects, no parallax tied to pointer, respect `prefers-reduced-motion` (finished static page), keep content readable and the portfolio the focus. Animate transform / opacity / clip-path, avoid layout thrash, target 60fps.

## Two modes only

| | Default (animated) | Quick view |
|---|---|---|
| URL | `/` | `/resume` (exists) |
| Motion | Full: hero sequence, reload waves, debug paint, toys | None. No motion JS, no eggs, print-ready |
| Who | Anyone browsing | Recruiter skimming, print, reduced data |

**The switch**

- Header, every breakpoint: one segmented control `[ Animated | Quick view ]`. Two real links (`/` and `/resume`), current one marked `aria-current="page"`.
- Going to Quick view: View Transitions API cross-document transition, circular wipe growing from the clicked control, 350ms. No support or reduced motion: normal navigation.
- Quick view page has the same control to go back.
- The last choice is saved in localStorage `view` only to style the control. No auto-redirect: a shared link always opens what the sender sent, and LCP is not delayed.
- `prefers-reduced-motion: reduce` on `/`: same content, static (final states), no hero sequence, no waves. Debug paint toggle still works but draws instantly.

**Removed**: `~` terminal, Konami pixel mode, Extras toggle, cursor ring, mascot, lightning-bolt seam, achievements other than the analyzer ones. Delete `src/features/terminal`, `src/features/cursor`, pixel CSS, Extras code, mascot code and their tests; migrate localStorage `hot-reload-eggs` to drop unknown fields.

## Keep / cut / upgrade

| Item (v0.3) | Verdict | v0.4 |
|---|---|---|
| Cursor ring + ripple follower | Cut | Native cursor only. Hover states live on the target itself (card corner ticks, phone arrows). Material ink ripple only inside the clicked button/card. |
| Hero debug-paint intro (1.3s) | Upgrade | "Hot reload sequence" (below), 2.4s, skippable, replayable. |
| Debug paint toggle (outlines) | Upgrade | Inspector mode: scan-line draws boxes, padding hatch, size labels, widget path tooltip, repaint rainbow. Header button + `D`. |
| Section enter flash | Upgrade | Per-section reload wave + heading token reload. |
| Seams (bolt, phone→thumb morph, etc.) | Upgrade | Keep the phone→first-card morph (View Transition / FLIP). Cut the bolt; each seam becomes a reload wave handoff. |
| Status strip "Running … n/6" | Keep + polish | Compact run pill with a frame bar; flashes "Reloaded" during a wave. Hidden on Quick view. |
| Mascot (widget box) | **Cut** | Owner: drop the character. Give its moments to non-character visuals: a keycap `r` in the hero sequence, a `flutter analyze` log line on "No issues found!", a release stamp / build log on v2027.1. |
| 7 bugs + counter | Upgrade | 7 lint issues (yellow squiggle in margins). Header shows `7 issues`. Fix = tiny reload wave on that spot. All 7 = analyzer pass + release-build confetti. |
| Achievement toasts | Cut most | Only "First fix" and "No issues found!". |
| Confetti | Upgrade | Widget-box confetti (small squares in brand colors), once, at release or at 0 issues. |
| Terminal `~` | Cut | Owner: users don't get it. `flutter doctor` facts stay on the page. |
| Konami pixel mode | Cut | Owner request. |
| Extras toggle | Cut | Quick view is the off switch. |
| STA sticky CSS-3D phone | Upgrade | Platform switcher iOS / Android / Web + screen hot-swap wave + 100K+ count-up. |
| Pipeline | Upgrade | Live CI run: streaming log lines, connector pulse, "All checks passed". |
| Release v2027.1 | Upgrade | `flutter build` progress bar → release card stamps in → artifacts list (CV, email, LinkedIn, GitHub). |
| Project cards | Upgrade | Skeleton → reload on enter (stagger), inspector hover, card→dialog shared-element morph. |

## Standout moments

### 1. Hero hot-reload sequence

Content is real HTML from first paint (LCP is the name). The sequence is an overlay plus transforms; it never hides text behind opacity 0 for more than one frame of LCP.

| t | What happens |
|---|---|
| 0.0s | Top-left run log types `$ flutter run -d chrome` / `Launching lib/main.dart…` (mono, small). |
| 0.3s | Debug paint skeleton draws: every hero widget gets its box (stroke draws in), labels `Column`, `Text`, `Image`, `Row`, yellow padding hatch. Text is grey placeholder bars. |
| 0.9s | A small code card slides in beside the name with a diff: `- Text('Hello, World!')` / `+ Text('Chakphet Phachanawan')`. A keycap `r` presses. Log: `Performing hot reload…`. |
| 1.3s | Hot reload wave: a cyan line sweeps left→right across the hero (clip-path, 550ms). Behind it boxes become finished UI; name letters snap in with a short stagger (y 6px→0, blur 4px→0). |
| 1.9s | Log: `Reloaded 1 of 1 libraries in {real ms}` where the number is the real measured time of this run (`performance.now`), never a made-up figure. |
| 2.4s | Overlay gone. Idle hero is calm. |

- Skip: "Skip intro" button, Esc, any scroll/touch. Replay: header ⚡ button or `R`.
- **State preserved toy**: a tiny Flutter counter FAB `+` in the hero corner ("You have pushed the button this many times"). Click it a few times, then hot reload: the wave runs, and the counter keeps its value with a `state preserved ✓` tag.
- Mobile: same sequence, vertical wave (top→bottom), code card under the name, 2.0s.

### 2. Debug paint inspector

- Toggle: header button (lucide `ScanLine`) and `D`. Default mode only.
- On: a horizontal scan line travels down the viewport (500ms); as it passes, every layout box in view draws its outline (cyan solid for widgets, dashed for layout-only), yellow hatch for padding, orange for margin, small corner labels like `Column 320×148`.
- Hover/focus a box: tooltip anchored to the box (not the pointer) with the widget path, e.g. `Scaffold › Column › ProjectCard › Text`, and its size. Touch: tap a box to see its label.
- Repaint rainbow: any element that animates while debug paint is on gets a border that cycles colour each repaint (Flutter's `debugRepaintRainbowEnabled`).
- Off: boxes collapse into their corners and fade (250ms).
- Content stays readable: outlines are 1px, labels sit outside text where possible, tooltip has an opaque background.
- Reduced motion: draws instantly.

### 3. Hot reload anywhere

- `R` (or the header ⚡) reloads the section in view: wave sweeps that section, its children rebuild with a stagger, status pill says `Reloaded`. Counter and other touched state stay.
- On first visit each section plays its own reload wave once on enter (replaces the old flash).
- Headings reload token-by-token: each word briefly shows as a grey box then snaps to text (no random glyph scrambling).

### 4. STA Friends: one codebase, three platforms

Fact used: "mobile and web app with single code base".

- Segmented `iOS | Android | Web` above the device. The frame morphs (motion `layout` animation, 450ms spring): notch phone → punch-hole phone → browser window.
- Chapter change: the screen swaps with a mini reload wave inside the screen + `↻ hot reload` chip.
- "100K+ downloads on Google Play" badge counts up 0→100K+ once on enter (the only allowed number).
- Phone tilt is tied to the chapter, not to the pointer or scroll speed (rotateY −14° → −6°).

### 5. Experience as a live CI run

- As each stage enters view: its node fills (spinner → ✓), the connector draws with a travelling pulse, and 2–3 log lines stream under it from real facts (e.g. `✓ publish VM KKU → App Store, Google Play`, `✓ lead STA Friends frontend: sprint planning, code review, mentoring`). CP Match stays text-only (NDA).
- Line fill uses CSS scroll-driven animation (`animation-timeline: view()`) with IntersectionObserver fallback. No scroll-jacking.
- End: `All checks passed` row with a green check stamp.

### 6. Projects

- Enter: cards appear as debug-paint skeletons, then a reload wave fills them in a 60ms stagger.
- Hover/focus: lift 4px, inspector corner ticks, size label; screenshot inside the device frame scrolls a little (only on hover, never auto).
- Open: shared-element morph from card thumbnail to dialog hero (View Transitions API in-document; fallback fade). Mobile: bottom sheet with spring.

### 7. Skills: `flutter pub get`

- On enter a small log prints `Resolving dependencies…`, then chips drop into their groups as `+ Flutter`, `+ Dart`, `+ GetX`… with a 30ms stagger, ending `Got dependencies!`.

### 8. Release build ending

- On enter: `flutter build web --release` log, a progress bar fills (900ms), then the release card stamps in (scale 0.96→1 + shadow), tag `v2027.1 — available from Jan 2027`.
- Artifacts list = the CTAs: `cv.pdf` download, email, LinkedIn, GitHub.
- Widget-box confetti once (60 squares, 1.2s, canvas). A release stamp stands in for the cut mascot flag.

### 9. Lint-issue hunt (replaces bugs)

- 7 yellow squiggles in margins or decoration, never on text or buttons. Header `7 issues` appears after the hero sequence.
- Click: the squiggle gets a mini reload wave and turns into `✓`; counter ticks down.
- 0 issues: `flutter analyze` → `No issues found!` toast, caret blink on the log line, confetti. Saved in localStorage.

## Motion safety rules

- Nothing follows the pointer. No parallax. No scroll-jacking, no smooth-scroll libraries.
- Waves are bounded to a section, max 1 sweep per 600ms, low luminance change (no full-screen white flash; WCAG 2.3.1).
- Every sequence ≤ 2.5s, skippable, and never blocks clicks or scrolling.
- Reading zones are calm: once a section has played, it is still until the user acts.
- `prefers-reduced-motion: reduce`: all of the above off; final states rendered; debug paint draws instantly.
- Touch: no hover-only info; tap a box in debug paint to see its label.

## Hard content rules (unchanged)

- Facts only from `docs/facts.md` / `src/content/`. Never invent metrics, clients, quotes.
- CP Match: NDA. Never write "WePOS", no screens. Text only.
- STA Friends: the only public number allowed is "100K+ downloads on Google Play". No ratings, no internal numbers. STA images are store promos — label them "Store promo".
- Phone number must never appear in site HTML/JS/CSS (CV PDF ships as is). Email `chakphet.ph@gmail.com` is fine.
- No analytics, trackers, or paid services.
- Site copy English, professional, recruiter-skimmable.

## Owner decisions (10 Dec 2026)

1. Hero keeps the classic Flutter counter ("You have pushed the button this many times") that survives a reload.
2. Hero code change `Text('Hello, World!')` → his name.
3. Quick view stays the separate `/resume` page.
4. Mascot is cut entirely.
5. Smoothness over bundle size / Lighthouse. No cursor-following, no pointer parallax, respect reduced motion.
