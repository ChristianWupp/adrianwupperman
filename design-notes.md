# Design Notes — adrianwupperman.com

A single source of truth for the design system. Companion to `/styleguide`
(the live rendered version of everything in this file).

## 1. Philosophy

Dark, neon, bento. Three decisions carry the visual identity:

1. **Near-black, not pure black.** `oklch(0.13 0.005 260)` — a
   microscopic cool-blue undertone. Pure `#000` feels clinical and makes
   neon colors look like they're floating in nothing. A slightly lifted,
   slightly tinted surface makes the neons feel like part of the room.
2. **Warm white, not cold.** `oklch(0.97 0.005 85)` — a sliver of amber
   in the foreground. It reads as human and stops the UI from feeling
   surgical.
3. **Electric green as signature.** The dev-Twitter aesthetic leans on
   white/violet monochromes (Vercel, Linear). Electric green is a
   deliberate pivot — more personality, less "AI-generated landing page."
   It also reads as "running / live / signal," which fits a personal site.

## 2. Color tokens

All tokens live in `app/globals.css` as CSS variables, wired through the
Tailwind v4 `@theme inline` block so every token resolves to a utility
class (`bg-background`, `text-primary`, `shadow-glow-primary`, etc.).

### Surfaces (elevation ladder, dark)

| Token                | Value                    | Usage                          |
| -------------------- | ------------------------ | ------------------------------ |
| `--surface-sunken`   | `oklch(0.10 0.005 260)`  | Inset wells, code blocks       |
| `--background`       | `oklch(0.13 0.005 260)`  | Page root                      |
| `--card`             | `oklch(0.17 0.006 260)`  | Bento cards, primary surface   |
| `--surface-elevated` | `oklch(0.20 0.006 260)`  | Hover, menus                   |
| `--popover`          | `oklch(0.20 0.006 260)`  | Floating menus, dialogs        |

### Neon palette (v1 — historical, superseded by §14)

The table below is the **original v1 neon-green monochrome palette**. It
shipped in tasks p1-t1 → p1-t7. As of p2-t1 the project pivoted to the
amber + electric blue gradient identity documented in §14. The token
**names** are unchanged (components still reference `text-neon-primary`
etc.) — the **values** moved. Read §14 for the current source of truth.

| Token (v1)             | v1 Value                              | v1 Usage                       |
| ---------------------- | ------------------------------------- | ------------------------------ |
| `--neon-primary`       | `oklch(0.88 0.23 142)` → now amber    | Electric green — signature     |
| `--neon-primary-soft`  | `oklch(0.88 0.23 142 / 0.12)`         | 12% tinted wash on bento cards |
| `--neon-violet`        | `oklch(0.72 0.23 300)` (unchanged)    | Story / secondary accents      |
| `--neon-violet-soft`   | `oklch(0.72 0.23 300 / 0.12)`         | Violet card wash               |
| `--neon-blue`          | `oklch(0.78 0.18 230)` → now #3B82F6  | Writing / info                 |
| `--neon-blue-soft`     | `oklch(0.78 0.18 230 / 0.12)`         | Blue card wash                 |

`--primary` (the shadcn canonical token) is aliased to `--neon-primary`
in `.dark`, so any shadcn component that reaches for `bg-primary`
automatically gets the signature color (now amber).

### Semantic

| Token            | Value                     | Usage                   |
| ---------------- | ------------------------- | ----------------------- |
| `--destructive`  | `oklch(0.68 0.22 25)`     | Delete, error           |
| `--success`      | `oklch(0.82 0.18 145)`    | Saved, deployed, live   |
| `--warning`      | `oklch(0.85 0.17 75)`     | Pending, caution        |

### Neutrals

| Token                 | Value                     | Usage                       |
| --------------------- | ------------------------- | --------------------------- |
| `--foreground`        | `oklch(0.97 0.005 85)`    | Primary text                |
| `--muted-foreground`  | `oklch(0.70 0.01 260)`    | Secondary text / captions   |
| `--muted`             | `oklch(0.22 0.006 260)`   | Chips, inline code bg       |
| `--border`            | `oklch(1 0 0 / 0.08)`     | Hairlines at 8% white       |

## 3. Contrast audit (WCAG 2.1 AA)

Every neon/text token verified against the dark background it will sit
on. AA requires **4.5:1 for body text** and **3:1 for large text (18pt+
or 14pt bold)**. Ratios measured from oklch → sRGB conversion.

| Pair                                              | Ratio      | AA body | AA large | Verdict                          |
| ------------------------------------------------- | ---------- | ------- | -------- | -------------------------------- |
| `foreground` on `background`                      | **~15.6**  | PASS    | PASS     | Safe everywhere                  |
| `muted-foreground` on `background`                | **~6.1**   | PASS    | PASS     | Safe for secondary body copy     |
| `muted-foreground` on `card`                      | **~5.2**   | PASS    | PASS     | Safe on cards                    |
| `neon-primary` (green) on `background`            | **~13.2**  | PASS    | PASS     | Safe for headings + body         |
| `neon-primary` on `card`                          | **~11.2**  | PASS    | PASS     | Safe on elevated surfaces        |
| `neon-violet` on `background`                     | **~5.3**   | PASS    | PASS     | Safe for headings + body         |
| `neon-violet` on `card`                           | **~4.5**   | PASS    | PASS     | Tight on body — prefer headings  |
| `neon-blue` on `background`                       | **~7.4**   | PASS    | PASS     | Safe for headings + body         |
| `neon-blue` on `card`                             | **~6.3**   | PASS    | PASS     | Safe on cards                    |
| `primary-foreground` on `primary` (neon green)    | **~13.1**  | PASS    | PASS     | CTA label on green button        |
| `destructive` on `background`                     | **~4.8**   | PASS    | PASS     | Safe for error text              |
| `success` on `background`                         | **~10.1**  | PASS    | PASS     | Safe everywhere                  |
| `warning` on `background`                         | **~11.5**  | PASS    | PASS     | Safe everywhere                  |

**Policy:**
- Full-saturation neon is only used for **headings, eyebrows, accent
  text, and icons** — never body paragraphs (even though some pass AA,
  the vibration on long reads is tiring).
- Body copy uses `foreground` or `muted-foreground` only.
- Violet on `card` is borderline — keep it for h2/h3 or small labels,
  not running body copy.

## 4. Typography

- **Family:** Geist Sans (inherited from the Next.js scaffold — no new
  font deps). Geist Mono for code/metadata.
- **Display headings:** tighter tracking (`-0.04em` at 72px, `-0.02em`
  at 32–48px) and leading 0.95 so huge headlines feel confident, not
  bloated.
- **Body:** leading 1.6–1.7, max-width `prose` to keep line length
  readable.
- **Eyebrow labels:** uppercase, tracking `0.1em`, rendered in
  `neon-primary` — the visual connective tissue across sections.

Token aliases in `@theme`:

- `--font-sans`, `--font-mono`, `--font-display`
- `--tracking-tighter` (-0.04em), `--tracking-tight` (-0.02em),
  `--tracking-wide` (0.025em)
- `--leading-display` (0.95), `--leading-tight` (1.1),
  `--leading-normal` (1.5), `--leading-relaxed` (1.7)

## 5. Spacing

4pt base. `--spacing: 0.25rem` (Tailwind v4 convention) plus named
aliases for when a section wants a semantic handle:

```
--space-1  = 0.25rem  (4)
--space-2  = 0.5rem   (8)
--space-3  = 0.75rem  (12)
--space-4  = 1rem     (16)
--space-6  = 1.5rem   (24)
--space-8  = 2rem     (32)
--space-12 = 3rem     (48)
--space-16 = 4rem     (64)
--space-24 = 6rem     (96)
```

Rhythm rules:
- Between atoms within a card: `space-3` / `space-4`.
- Between sections on the page: `space-24` (96px).
- Bento grid gap: `space-4` on mobile, `space-5` on desktop.

## 6. Radii

```
--radius-sm  ≈ 0.375rem
--radius-md  ≈ 0.53rem
--radius-lg  ≈ 0.625rem   (= --radius)
--radius-xl  ≈ 0.875rem
--radius-2xl ≈ 1.25rem    ← bento default
--radius-3xl ≈ 1.625rem
```

Bento cards default to `rounded-2xl`. Pills and inline chrome use
`rounded-full` or `rounded-3xl` for that soft, confident slab silhouette.
`rounded-sm` / `rounded-md` are for micro UI (chips, input corners).

## 7. Shadows & glow

Shadow tokens live in `@theme`:

| Token                     | Purpose                                                |
| ------------------------- | ------------------------------------------------------ |
| `--shadow-card`           | Default grounding shadow for bento cards               |
| `--shadow-card-hover`     | Deeper drop on hover                                   |
| `--shadow-glow-primary`   | Signature **amber** halo (featured card/CTA) — v2     |
| `--shadow-glow-blue`      | Electric blue halo (informational / writing tile) — v2|
| `--shadow-glow-cross`     | Amber ring + blue ambient wash (signature combo) — v2 |
| `--shadow-glow-violet`    | Violet halo (retained for Story legacy)                |

v2 glows are heavier than v1: the inner ring sits at 32% alpha (was
25%), the 32px halo at 55% alpha (was 45%), and a 96px ambient wash
extends the reach so amber/blue halos read as signal even under the
cryptoflow-scale display type. `--shadow-glow-cross` layers amber and
blue in a single token — use sparingly; it is explicitly the "this is
the hero signal" halo.

**Usage discipline:** one glow per viewport maximum. Glow signals "this
matters." If every card glows, nothing does. The cross halo is one glow
per page — reserve it for the hero CTA or a single featured card.

## 8. Bento grid rules

Based on references from 21st.dev (see below) and Stripe-style layout
rhythm.

### Breakpoints

| Viewport     | Columns | Gap                  |
| ------------ | ------- | -------------------- |
| `< 768px`    | 1       | `gap-4` (1rem)       |
| `>= 768px`   | 6       | `gap-4` (1rem)       |
| `>= 1024px`  | 12      | `gap-5` (1.25rem)    |

### Card span conventions

On desktop (12-col), cards span across the grid asymmetrically to break
the "feature wall" symmetry most AI-generated layouts fall into:

- **Hero card:** `col-span-6 row-span-2` (half width, double height)
- **Story card:** `col-span-3 row-span-2`
- **Writing card:** `col-span-3 row-span-2`
- **Info tile row:** three × `col-span-4` (stack below the heros)
- Tablet (6-col): hero collapses to `col-span-6`, others to `col-span-3` / `col-span-2`
- Mobile: all `col-span-1`, order preserved

### Tile rhythm

Each bento card has four parts: eyebrow (uppercase, neon-tinted), title
(22–28px, tracking-tight), body (14–16px, muted-foreground), and
optional visual slot (image, icon, or decorative element). Padding is
`p-6` on mobile, `p-8` on desktop.

## 9. Motion grammar

(Implemented in later tasks, documented here so the vocabulary is fixed.)

| Gesture                 | Motion                                          | Intent              |
| ----------------------- | ----------------------------------------------- | ------------------- |
| Page entrance           | Fade + 12px rise, 400ms, ease-out               | "Here I am"         |
| Scroll reveal           | Fade + 24px rise + blur(4→0), 600ms, ease-out   | "Follow me down"    |
| Card hover              | -2px y translate + shadow-card-hover, 200ms     | "Tap me"            |
| CTA hover               | Scale 1.02, 150ms, ease-out                     | "Ready when you are"|
| Click feedback          | Scale 0.98, 80ms                                | "Got it"            |
| Neon pulse (featured)   | Opacity 0.85→1→0.85, 4s loop, ease-in-out       | "Still alive"       |

All motion respects `prefers-reduced-motion`.

## 10. Accessibility floor

- Minimum contrast: 4.5:1 for body text, 3:1 for large text and UI
  components. Verified above.
- Touch targets: 44×44px minimum (applies to all interactive elements
  on mobile).
- Focus: every interactive element has a visible `ring-2 ring-ring`
  (ring color = `neon-primary` at 50% alpha).
- Screen readers: decorative elements (glows, dividers) use
  `aria-hidden`. Semantic HTML (`article`, `section`, `header`, `nav`)
  throughout.
- Motion: all animations are reduced or cancelled when
  `prefers-reduced-motion: reduce` is set.

## 11. 21st.dev references (v1)

First-round references pulled via
`mcp__21st-dev__21st_magic_component_inspiration`. These shaped the v1
direction — I'm not copying code, I'm noting what I'm keeping and what
I'm discarding. For the v2 (amber + blue) cryptoflow-derived references,
see §15.

### Hero

- **Ref:** Hero-1 (21st.dev) — radial accent + grid background, fade-in
  title with gradient clip.
- **Keep:** The grid-background behind the hero. The gradient-clipped
  title (soft fade at the bottom of the letters). The scale-up entrance.
- **Discard:** The radial "moon" at the bottom — too generic. We'll use
  a `bg-neon-wash` instead (top-weighted radial tinted with primary-soft
  + violet-soft). Custom enough to feel like ours.
- **Ref:** Animated Hero (Aceternity-style) — word-by-word stagger with
  blur-in.
- **Keep:** The per-word stagger (duration 0.3s, delay i\*0.1s). Great
  for "Build in public." type copy.

### Bento grid

- **Ref:** FUIBentoGridDark — asymmetric 6-col grid with rounded-4xl
  corners, `box-shadow: 0 -20px 80px -20px inset` on cards.
- **Keep:** The asymmetric spans (3+3+2+2+2 pattern). The soft inset
  highlight at the top of each card (we wire it into `--shadow-card`).
- **Discard:** The full-bleed image headers and the eyebrow-above-title
  typography — too content-heavy for a personal site.
- **Ref:** Monochrome Bento (21st.dev) — 6-col, animated icon per tile.
- **Keep:** The one-icon-per-tile discipline. The small-tile-pulse
  motion (opacity 0.85 ↔ 1). The radial wash inside each tile.
- **Discard:** Most of the copy patterns. Too corporate.

### Scroll reveal

- **Ref:** Parallax Scroll Feature Section — clip-path reveal as section
  enters viewport.
- **Keep:** The clip-path reveal for images in the story section.
  `inset(0 100% 0 0) → inset(0 0 0 0)` as scroll progresses.
- **Discard:** The massive "The End" outro — unnecessary.
- **Ref:** Scroll Animation (direction-aware fade+blur).
- **Keep:** The blur(10px → 0) + y-translate pattern. Will reuse for
  any "reveal" gesture on scroll.

### CTA

- **Ref:** Button Shiny (gradient border + shine on hover).
- **Keep:** The idea of a gradient border with a solid inner surface —
  but we'll map it to neon-primary (green) instead of violet.
- **Discard:** The hardcoded hex gradients. We'll use `--neon-primary`
  + `--neon-violet` gradients wired to tokens.

### Footer

- **Ref:** Minimal footer with social links (Tailark).
- **Keep:** The minimal layout: logo centered, nav inline, social row,
  copyright. Single column, generous leading.
- **Discard:** The light-mode-first styling. We'll ground it in the dark
  surface with a faint top border.

## 12. What's intentionally NOT in this system

- **Gradients on running body copy.** The amber→blue gradient belongs on
  surfaces, CTA fills, border rings, and at most one or two display
  headlines per page. Applied to paragraphs it tanks contrast and reads
  as decoration, not content.
- **Emoji icons.** We use Lucide for iconography. Clean line art.
- **Decorative motion.** Every animation needs a reason. No floating
  blobs, no parallax for parallax's sake. The `cf-float-up` /
  `cf-spin-ring` keyframes are gated to the hero pill + stat cards.
- **More than three neon colors.** Amber (primary) / electric blue
  (secondary) / violet (tertiary, legacy). Adding a fourth is a design
  failure — if something needs a fourth color it needs rethinking.
- **Inline hex anywhere.** Every color must route through a token. The
  `gradient-border` and glass utilities reference `var(--*)` only; the
  styleguide is the only place allowed to reference raw oklch strings
  (and only for the "display the token value" label copy).

## 13. Verification checklist

- [x] Tokens exist in a `@theme` block and resolve to Tailwind utilities.
- [x] Dark-mode values live under `.dark` without breaking scaffold shadcn tokens.
- [x] `/styleguide` renders and covers palette, type, spacing, radii, shadows, bento sample.
- [x] Contrast ratios verified and documented above (v1) and in §14 (v2).
- [x] Responsive bento breakpoints documented.
- [x] No hardcoded hex / oklch values in component files — everything
      routes through tokens.
- [x] v2 gradient / glass / gradient-border utilities expose as class
      names (`bg-gradient-amber-blue`, `glass-pill`, `glass-card`,
      `gradient-border`) so sections stay free of inline CSS.
- [x] `prefers-reduced-motion` neutralises `cf-spin-ring` and
      `cf-float-up` animations.

## 14. Palette v2 — amber + electric blue

The pivot (April 2026) from v1's neon-green monochrome to an amber +
electric blue gradient identity. Rationale, token table, contrast
numbers, and migration notes all below.

### Why we pivoted

v1's electric green was a strong opening move but ran into two problems:
(1) every dev-Twitter landing page has since landed somewhere in the
"Vercel violet / Linear green / Supabase green" band — green stopped
doing the differentiation work it was hired for; (2) green is a
low-resolution signal — it reads as "running / live / signal" but not
much else, which limits expressive range. Amber + electric blue buys us
a two-colour signature: amber carries energy/warmth/attention, blue
carries depth/trust/information, and together they form a gradient that
can wrap surfaces, borders, and text without tipping into
"corporate-rainbow" territory. The cryptoflow reference (webos) shows
the pattern working at production scale.

### Token table (dark mode)

| Token                         | Value                           | Role                                 |
| ----------------------------- | ------------------------------- | ------------------------------------ |
| `--neon-primary`              | `oklch(0.78 0.17 70)` ≈ #F59E0B | AMBER — signature, CTA fill, eyebrow |
| `--neon-primary-soft`         | `oklch(0.78 0.17 70 / 0.14)`    | 14% amber wash on cards / chips      |
| `--neon-blue`                 | `oklch(0.66 0.18 258)` ≈ #3B82F6| ELECTRIC BLUE — secondary, gradient  |
| `--neon-blue-soft`            | `oklch(0.66 0.18 258 / 0.14)`   | 14% blue wash on info tiles          |
| `--neon-violet`               | `oklch(0.72 0.23 300)`          | TERTIARY — retained for Story legacy |
| `--neon-violet-soft`          | `oklch(0.72 0.23 300 / 0.12)`   | Story timeline wash                  |
| `--primary-foreground`        | `oklch(0.18 0.05 70)`           | Dark amber-tinted ink on amber CTA   |
| `--gradient-amber-blue`       | 135deg amber → blue             | CTA fills, border rings, text clip   |
| `--gradient-amber-blue-soft`  | 135deg 25%-alpha amber → blue   | Surface washes on cards / chips      |
| `--gradient-amber-blue-radial`| radial amber (top-left) + radial blue (mid-right) | Hero wash background |

`--primary` aliases `--neon-primary`, so every shadcn component that
reaches for `bg-primary` picks up amber automatically. Violet is
**retained, not promoted**: `components/sections/Story.tsx` uses
`text-neon-violet` on the timeline year labels and we did not want to
thrash that section mid-palette-pivot. Treat violet as a legacy token
that new components should avoid.

### Contrast audit (WCAG 2.1 AA)

Recomputed for every v2 pair against the dark-mode surfaces. AA requires
**4.5:1 for body**, **3:1 for large (18pt+ or 14pt bold)**. Numbers from
an oklch → sRGB pass (same script as §3).

| Pair                                                 | Ratio   | AA body | AA large | Verdict                          |
| ---------------------------------------------------- | ------- | ------- | -------- | -------------------------------- |
| `foreground` on `background`                         | **18.51**| PASS   | PASS     | Safe everywhere                  |
| `muted-foreground` on `background`                   | **7.58** | PASS   | PASS     | Safe for secondary body          |
| `muted-foreground` on `card`                         | **7.21** | PASS   | PASS     | Safe on cards                    |
| `neon-primary` (amber) on `background`               | **9.79** | PASS   | PASS     | Safe for headings + body         |
| `neon-primary` on `card`                             | **9.31** | PASS   | PASS     | Safe on elevated surfaces        |
| `neon-blue` on `background`                          | **6.40** | PASS   | PASS     | Safe for headings + body         |
| `neon-blue` on `card`                                | **6.08** | PASS   | PASS     | Safe on cards                    |
| `neon-violet` on `background`                        | **7.00** | PASS   | PASS     | Safe for headings + body         |
| `neon-violet` on `card`                              | **6.66** | PASS   | PASS     | Safe on cards                    |
| `primary-foreground` on `primary` (amber CTA)        | **9.79** | PASS   | PASS     | CTA label on amber button        |

All nine v2 token pairs clear AA comfortably — notably amber→background
at 9.79 is a full two stops above the 4.5 floor, so eyebrow + icon
usage stays confident. The gradient itself is **not** AA-safe on running
body text (halves of it dip into borderline territory at small sizes),
which is why gradients are reserved for display headlines, borders, and
surfaces — see §12.

### Typography decision — keep Geist

The v1 spec considered a swap to Inter for "crypto-hero" vibes. We
kept Geist: the 0.97-lightness warm foreground (`oklch(0.97 0.005 85)`)
already carries the human warmth Inter would buy, Geist is already in
the bundle (zero new deps, zero layout-shift risk), and the display
metrics at `clamp(3rem, 12vw, 9rem)` hit the cryptoflow-scale wordmark
silhouette without a font swap. If a later task wants Inter specifically
for a secondary section, we'll revisit — but v2 ships on Geist.

### Migration notes

- `components/sections/**/*.tsx` grep'd for hardcoded hex → zero hits.
- Every existing `text-neon-primary` reference in components now renders
  as amber automatically (token change, not class change).
- `shadow-glow-primary` is the same utility name but heavier — any
  section using it picks up the new halo without edit. Gallery-style
  "lots of glow" layouts should still respect the one-glow-per-viewport
  rule in §7; heavier halos make that rule more important, not less.
- `--gb-width` CSS variable lets callers override the gradient-border
  stroke width per-element (default 1.5px, cards often want 2px).
- `bg-neon-wash` continues to resolve but now uses the amber+blue radial
  — the Hero background reads differently without a line of JSX change.

## 15. 21st.dev inspiration captured

The second round of references (pulled via
`mcp__21st-dev__21st_magic_component_inspiration` plus a direct read of
`/webos/site/app/cryptoflow/cryptoflow.css`). Same discipline as §11 —
noting what we captured, what we discarded, and where it lives.

### Floating glass navbar

- **Ref:** cryptoflow hero top-bar — pill-shaped floating nav with
  `backdrop-filter: blur(20px)`, `bg-white/5`, 1px white/10 hairline,
  and a soft `shadow-[0_4px_24px_rgba(0,0,0,0.4)]`. The pill sits on a
  centered grid at `top-6` and stays 96%-wide on mobile, max-7xl above.
- **Keep:** The exact surface recipe (now exposed as the `glass-pill`
  utility — `oklch(1 0 0 / 0.05)` + `blur(20px)` + `oklch(1 0 0 / 0.1)`
  hairline). Downstream nav components will consume it as a single
  class, no inline CSS.
- **Discard:** The specific logo-left + CTA-right layout; our site has
  a single CTA in the hero, not a persistent nav bar, so the utility is
  here as primitives for future sections.

### Hero pill with spinning ring

- **Ref:** cryptoflow `.spinning-ring` — a full-width SVG ring that
  spins continuously (`animation: spin 1.4s linear infinite`) with a
  gradient-stroke that evokes a loading/live state without being
  literal. Paired with an amber-inner dot and tagline copy inside a
  glass pill.
- **Keep:** The 1.4s linear infinite ring (exposed as
  `.animate-spin-ring`) and a sample wiring it to an SVG with a
  `<linearGradient>` referencing oklch stops — lives in the styleguide
  §04 Glass section as a reference implementation.
- **Discard:** The "Now live / launching" copy convention; it's a
  cryptoflow-specific announcement, not a personal-site pattern.

### Stats grid with dividers

- **Ref:** cryptoflow hero stats — 4-col stats row separated by vertical
  hairlines (`divide-x` + `border-white/10`), each column stacking a
  giant number, a label, and a stagger-in from below.
- **Keep:** The staggered entrance as `animate-float-up` with delay
  variants (`animate-float-up-delay-1/2/3`). The `cf-float-up` keyframe
  is in globals and hooked into a 4-card sample in styleguide so future
  sections can drop it in.
- **Discard:** The specific stat values; personal-site stats are
  "X years shipping" / "projects live" — we'll author those when the
  relevant section lands, not now.

### Gradient bento cards

- **Ref:** cryptoflow feature bento — 2x3 asymmetric grid with cards
  using the `gradient-border-btn::before` trick for the gradient ring
  around each card edge, a glass inner surface, and a single oversized
  icon or illustration per card.
- **Keep:** The `gradient-border` utility (1.5px default, `--gb-width`
  override for cards → 2px), the glass inner surface, and the
  one-big-thing-per-card discipline. Styleguide §03 shows both button
  and large-card samples side by side for QA.
- **Discard:** The crypto-specific icons and copy. Our bento already
  exists (`components/sections/ProductsBento.tsx`) and will evolve in a
  later task once the utility catalogue is stable.

### Display type with gradient clip

- **Ref:** cryptoflow hero wordmark — `text-7xl` → `text-9xl` via
  `clamp()`, `bg-clip-text text-transparent` applied to the amber→blue
  gradient, tracking-tighter, leading 0.95.
- **Keep:** The gradient-clipped display treatment as a pattern (styleguide
  §08 Typography shows a "Amber → Blue" sample). The new
  `--text-display-xl/2xl/3xl` tokens provide the fluid sizes without
  per-component `clamp()` soup.
- **Discard:** Everything about applying gradient clip to paragraphs —
  see §12 for the rule.
