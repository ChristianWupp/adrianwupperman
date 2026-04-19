# QA Report — p1-t7

Worktree: `worktree-atomic-stirring-wadler`
Date: 2026-04-19
Scope: polish + QA pass over tasks p1-t1..t6 (scaffold, design system,
Hero, ProductsBento, Story, Footer).

## Verdict: SHIP.

All six tasks meet their specs. One small polish fix was applied
(Hero secondary-CTA touch-target bumped from 40px to 44px). No
blockers, no majors found.

## 1. Build health

| Check                      | Result | Evidence                          |
| -------------------------- | ------ | --------------------------------- |
| `bunx tsc --noEmit`        | PASS   | Exit 0, no output                 |
| `bun lint`                 | PASS   | Exit 0, no warnings               |
| `bun run build` production | PASS   | Exit 0, all routes static-rendered |

Build output (after polish fix):

```
Route (app)
  / (static)
  /_not-found (static)
  /styleguide (static)
Compiled successfully in 1029ms; TypeScript check 911ms; static 5/5 in 180ms.
```

Static chunk total: ~832 KB across all chunks. Largest individual
chunk: 224 KB (~/static/chunks/0n~dq4kpx9xxx.js). Home route first-load
JS is well under the 500 KB flag.

## 2. Runtime smoke (`bun dev --port 3010`)

| Probe                                                 | Result                |
| ----------------------------------------------------- | --------------------- |
| `GET /` status                                        | 200                   |
| `GET /styleguide` status                              | 200                   |
| Hero name `Adrian Wupperman` present                  | YES (9 occurrences)   |
| Product titles rendered (5/5)                         | YES (Sidewinder, TinyAgent, Signal Weekly, Lattice, Shipcraft each × 2 — once in DOM + once in flight payload) |
| Story heading phrase                                  | YES (1 occurrence of `From Twitter threads to products that ship`) |
| X link `https://x.com/adrianwupperman`                | YES (4 occurrences, 2 anchors + flight) |
| `target="_blank"` count                               | 8 (matches 4 external anchors × 2) |
| `rel="noopener...` count                              | 8                     |
| `className="undefined"` / `className={}`              | 0                     |
| Dev log errors / warnings / hydration                 | none                  |

Dev-server log (only request logs, no errors):

```
✓ Ready in 140ms
 GET / 200 in 194ms
 GET /styleguide 200 in 73ms
```

Dev server was stopped after smoke.

## 3. Responsive smoke (traced from code)

| Viewport | Assessment                                                                                                                             |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 375px    | Hero name `clamp(2.75rem, 10vw, 8rem)` → 44px (floor) — fits. Bento collapses to 1 col (`grid-cols-1`). Footer stacks via `flex-col`. CTA row stacks via `flex-col`. |
| 768px    | Hero lands at ~77px font size. Bento switches to `md:grid-cols-6`. Footer switches to `sm:flex-row`. CTA row sits side-by-side.                              |
| 1024px   | Bento expands to `lg:grid-cols-12` asymmetric. Hero at 102px.                                                                         |
| 1440px   | Hero clamps at max (128px). Container `max-w-6xl`/`max-w-5xl` caps width.                                                             |

- No fixed widths above 176px (`min-w-[11rem]` on primary CTA fits
  smallest viewport — 375px).
- No `overflow-x` hints in sections; `px-6` horizontal padding prevents
  edge bleed.
- Hero's `min-h-[100svh]` uses the small-viewport-height unit — correct
  for mobile address-bar behaviour.

No horizontal overflow expected at any breakpoint.

## 4. Accessibility

- **Hardcoded colors in sections**: 0 matches for `#`, `rgb(`, `oklch(`
  in `components/sections/**/*.tsx` and `app/page.tsx`. All color is
  token-driven.
- **Contrast**: pair ratios documented in `design-notes.md` §3 all pass
  WCAG 2.1 AA. No new token usage in sections violates those rules.
- **Focus-visible rings**: 5 usages of `focus-visible:ring-*` across
  4 section files — every interactive element (4 anchors) has a visible
  ring token-bound to `ring-ring` (`--neon-primary / 0.5`).
- **Keyboard reachability**: 0 interactive `<div>`s with `onClick` —
  all interactives are `<a>` or `<button>`.
- **Footer aria-labels**: all 4 social anchors have `aria-label=` ("Follow
  on X", "GitHub profile", "Email", "LinkedIn profile"). Social list
  itself also carries `aria-label="Social links"`.
- **mailto link**: has neither `target` nor `rel` — correct behaviour
  per p1-t6 spec (email app should open natively).
- **Landmarks (HTML)**: rendered HTML has exactly 1 `<main>` and 1
  `<footer>`. There is 1 `<header>`, but it is nested inside a
  `<section>` in `components/sections/ProductsBento.tsx:93` — per
  HTML5 spec, nested `<header>` does not create a second banner
  landmark. Acceptable.
- **Touch-target fix (applied)**: `components/sections/Hero.tsx:166`
  — secondary CTA `href="#story"` was `h-10` (40 px), below the
  44 × 44 floor in `design-notes.md` §10. Bumped to `h-11` (44 px).

## 5. Performance

- **Build sizes**: largest static chunk 224 KB. No route flagged > 500 KB.
- **CLS**: bento reserves height with `min-h-*` per card
  (`components/sections/ProductsBento.tsx:68`), no `<img>` / `<Image>`
  use, no dynamic imports, no async content without reserved space.
  Expected CLS < 0.1.
- **Fonts**: Geist + Geist_Mono via `next/font/google` in
  `app/layout.tsx:5-13` — self-hosted, no FOUT risk. No new fonts
  beyond Geist family (checked `package.json`).
- **Motion at mount**: 5 simultaneous Framer Motion components (Hero's
  container, eyebrow, name, tagline, CTA row). Story's 16 motion
  components are guarded by `useInView({ once: true, amount: 0.3 })`
  and only animate when scrolled into view. Bento and Footer use CSS
  transitions only. 5 mount-time motion elements is well under the 20
  threshold.
- **Lighthouse**: no automated runner available in this worktree; SKIPPED.
  Manual reasoning: static-prerendered routes, small chunk sizes,
  Geist self-hosted, token-driven CSS (no runtime theme switch),
  Framer Motion gated behind viewport. Expect LCP < 1.5s, CLS ~ 0,
  TBT minimal (only Hero + Story are client components; Bento + Footer
  are server-rendered).

## 6. Design-system fidelity

- 0 hardcoded `#`, `rgb(`, `rgba(`, `oklch(` in `components/sections/**`
  and `app/page.tsx`.
- Colors in `app/globals.css` only — expected.
- Fonts: Geist Sans + Geist Mono only (no new font deps in
  `package.json`).
- `/styleguide`: HTTP 200, phrases `Dark. Neon.`, `Palette`, `Typography`,
  `Spacing`, `Bento grid`, `Build in public` all render.

## 7. Per-task verdict

### p1-t1 — scaffold
PASS. Next.js 15.2.4 / Tailwind v4 / Framer Motion / shadcn primitives
all present (`package.json`). `bun dev` serves without console errors.
`tsc --noEmit` clean. `bun lint` clean.

### p1-t2 — design system
PASS. Tokens live in `app/globals.css:13-138` `@theme inline` block.
`.dark` overrides at `app/globals.css:196-267`. `/styleguide` renders
HTTP 200 and covers palette / type / spacing / radii / shadows / bento
sample. Contrast audit documented in `design-notes.md` §3.

### p1-t3 — Hero
PASS. Name + tagline + CTA all present. CTA = X link, `target="_blank"`,
`rel="noopener noreferrer"` at `components/sections/Hero.tsx:137-139`.
Stagger + fade/slide + blur-to-sharp implemented via
`containerVariants`, `riseVariants`, `nameVariants`. Reduced-motion
guard at `components/sections/Hero.tsx:74-78`. Responsive clamp
`text-[clamp(2.75rem,10vw,8rem)]` at line 115.
NOTE (fixed): secondary link was `h-10` (40 px). Bumped to `h-11`
to satisfy the 44 × 44 touch-target floor.

### p1-t4 — ProductsBento
PASS. 5 cards sourced from `lib/products.ts`
(`components/sections/ProductsBento.tsx:120`). Asymmetric 12-col grid
with per-card span at lines 58-64. Hover scale + selective glow
controlled by `canGlow` flag (lines 80-81, 121-122). CLS protected by
`MIN_HEIGHTS` at lines 68-74. Collapses to `grid-cols-1` on mobile at
line 115.

### p1-t5 — Story
PASS. Narrative text at `components/sections/Story.tsx:144-176`.
Timeline of 4 milestones at lines 75-89 + 179-205. `useInView` with
`once: true, amount: 0.3` at line 97. Staggered via
`staggerChildren: 0.1` at line 45. Reduced-motion respected at line 99-102.

### p1-t6 — Footer
PASS. 4 socials in `SOCIALS` array at `components/sections/Footer.tsx:87-113`.
X/Twitter marked `prominent: true` (line 93), gets `size-6` icon
(line 192), `text-neon-primary` color (line 175), and
`hover:shadow-glow-primary` halo (line 176). All icon-only anchors
have `aria-label=` (line 157). 44 × 44 hit target via `size-11`
(line 164). `focus-visible:ring-ring` at line 169. mailto has no
target/rel (line 159: `external: false`).

## 8. Severity breakdown

| Severity  | Count | Items                                                        |
| --------- | ----- | ------------------------------------------------------------ |
| Blocker   | 0     | —                                                            |
| Major     | 0     | —                                                            |
| Minor     | 1     | Hero secondary-CTA touch-target height (40 → 44 px) — FIXED  |

## 9. Summary

Ship. Every task meets its spec, the build is clean, runtime renders
as expected, accessibility holds, and perf signals are green. The one
issue caught during the pass — a 40 px secondary CTA on the Hero —
was fixed inline. No test framework exists in this repo yet; that is
documented and not a blocker for a landing page of this size.
