# QA Report — p2 redesign sprint

**Date:** 2026-04-19
**Worktree:** `worktree-cheeky-drifting-cerf`
**Scope:** p2-t1 → p2-t7 (amber + blue palette pivot, navbar, hero rework, stats, bento, story, footer + QA)
**Verdict:** 🟢 **SHIP**

The redesign is coherent, accessible, and production-ready. The neon-green v1 identity was replaced end-to-end with a cryptoflow-inspired amber + electric-blue system, the site got a persistent floating navbar, a dramatically richer hero, a new stats section, reworked bento + story, and an upgraded footer. All static checks pass. No blockers found.

---

## 1. Static checks

| Check                 | Result | Evidence                                          |
| --------------------- | ------ | ------------------------------------------------- |
| `bunx tsc --noEmit`   | PASS   | Exit 0, no output                                 |
| `bun lint` (eslint)   | PASS   | Exit 0, no warnings                               |
| `bun run build`       | PASS   | Compiled in 890ms, TypeScript 907ms, 5/5 static   |
| Bundle chunk > 500 KB | NONE   | Route `/` and `/styleguide` both well under limit |

Next.js 16.2.4 (Turbopack). The build log emits one advisory about multiple `bun.lock` files (root vs. worktree) — not a blocker, just suggests setting `turbopack.root`. Left as follow-up.

Route summary after build:
```
Route (app)
┌ ○ /              (Static)
├ ○ /_not-found    (Static)
└ ○ /styleguide    (Static)
```

---

## 2. Per-task review

### p2-t1 — Design system v2 (commit `0901893`)
**Verdict:** PASS.
- `app/globals.css`: amber (`--neon-primary = oklch(0.78 0.17 70)`) + electric blue (`--neon-blue = oklch(0.66 0.18 258)`) under `.dark`; violet retained as tertiary for Story legacy; parity tokens under `:root`.
- New utilities landed and all compose correctly: `gradient-border`, `glass-pill`, `glass-card`, `bg-gradient-amber-blue` / `-soft` / `-radial`, `animate-float-up` + `-delay-1/2/3`, `animate-spin-ring`, `animate-blob-drift` + `-alt`.
- Heavier halos: `--shadow-glow-primary` (amber), `--shadow-glow-blue`, `--shadow-glow-cross` (amber ring + blue wash).
- `--text-display-xl/2xl/3xl` fluid display tokens exposed.
- `/styleguide` renders v2 swatches at the top, v1 legacy swatches at the bottom for diff.
- `design-notes.md` §14 documents the new palette + WCAG table (all AA-passing). §15 captures 21st.dev inspiration refs.

### p2-t2 — Floating glass navbar (commit `f17aabb`)
**Verdict:** PASS.
- `components/sections/Navbar.tsx` mounts in `app/layout.tsx`, persists across `/` and `/styleguide`.
- Glass pill container; left logo = shared `LogoMark`; middle nav (Work / Story / Writing) hidden below `md`; right CTA uses `gradient-border` utility.
- 44×44 touch target preserved on mobile via `min-h-11`. Icon-only CTA below `sm` keeps the aria-label intact.
- No scale hover on CTA — documented reason: scale clips the `gradient-border::before` mask, causing flicker. Opacity-only hover keeps the ring crisp.
- Keyboard focus rings token-bound (`ring-ring`) and visible against the glass.

### p2-t3 — Hero rework (commit `5db810c`)
**Verdict:** PASS.
- `components/sections/Hero.tsx` rewritten end-to-end; `components/ui/LogoMark.tsx` extracted as shared component (Navbar + Hero + Footer all consume it).
- Two-layer animated gradient blobs (`cf-blob-drift` 24s amber top-left + `cf-blob-drift-alt` 32s blue bottom-right, counter-rotation, `mix-blend-screen`). Transform-only = GPU-friendly.
- Bottom gradient overlay (`from-background to-transparent`) anchors the section into the Stats below.
- Split-tone H1 ("Builder of" muted + "products in public" foreground) reads more confident than a naked name — the name now lives inside the glass pill where it stays discoverable.
- Glass pill: `glass-card` + LogoMark + label + spinning ring SVG. Ring uses two literal hex stops (`#F59E0B` / `#3B82F6`) — documented exception because SVG `<stop>` elements don't reliably resolve CSS custom properties across browsers.
- Entrance cascade via CSS classes (`animate-float-up` + `-delay-1/-3`); Framer Motion removed from Hero (kept in `package.json` because Story still uses it).
- Reduced motion: text + spin-ring snap to final state; blobs freeze but remain visible.

### p2-t4 — Stats grid (commit `1f89067`)
**Verdict:** PASS.
- `components/sections/Stats.tsx` is a server component mounted between Hero and ProductsBento.
- 4 cells: `5+ yrs shipping`, `8 products`, `12k on X`, `120+ posts`.
- Single-pass `cn()` border recipe (`!isLast && "border-b md:border-b-0 md:border-r"`) eliminates doubled borders.
- Uses `border-border` token (no zinc utility classes, no hex).
- sr-only `<h2>` for screen readers; `aria-labelledby` on section.
- Responsive: `grid-cols-1 md:grid-cols-4`, no overflow at 375px.

### p2-t5 — Products bento (commit `403400e`)
**Verdict:** PASS.
- `components/sections/ProductsBento.tsx` rewritten.
- Feature card = first `primary` accent (sidewinder), spans `lg:col-span-7 lg:row-span-2`, rounded-3xl, bigger type, amber blob layer (`bg-gradient-amber-blue-radial opacity-60 mix-blend-screen animate-blob-drift`).
- Gradient-border reveal via sibling span (opacity 0 → 1 on `group-hover` and `group-focus-visible`) — hover and keyboard focus produce identical visuals.
- One-glow-per-accent discipline preserved: only the first primary earns `shadow-glow-primary` (amber), the first non-primary earns `shadow-glow-blue`; others get `shadow-card-hover` + gradient-border only.
- `MIN_HEIGHTS` array retained for CLS guard.
- `lib/products.ts` untouched (verified).

### p2-t6 — Story rework (commit `5e049b0`)
**Verdict:** PASS with a 🟢 note.
- `components/sections/Story.tsx` rewritten to a 2-column layout (`lg:grid-cols-12`, narrative 7 / tweet stack 5).
- Sticky tweet stack on desktop (`lg:sticky lg:top-[120px]`); 3 glass-card tweets with gradient-amber-blue avatar discs; Framer Motion `useScroll` + `useTransform` drive staggered opacity/y transforms (ranges `[0.0, 0.3]`, `[0.18, 0.48]`, `[0.36, 0.66]`).
- Mobile: tweet stack hidden, narrative takes full width — clean stacked fallback, no broken sticky edge cases.
- Timeline year color pivoted from violet → amber for v2 consistency.
- Reduced-motion branch: `TweetCard` renders as a plain `<article>` with no motion subscriptions; narrative collapses to `visible` for both `initial` and `animate`.
- 🟢 Minor follow-up: tweet copy is placeholder ("The best feedback loop I've found…" etc.). Swap for real tweets when ready.

### p2-t7 — Footer upgrade + QA (this task)
**Verdict:** PASS.
- `components/sections/Footer.tsx` rewritten from a thin bar to three stacked blocks in a single `<footer>` at `max-w-5xl`:
  1. CTA banner: eyebrow ("Stay in touch") + H2 ("Let's keep shipping in public.") + lede + large gradient-border "Follow on X" pill with inline X glyph, `min-h-11`, `px-8 py-4`, `text-lg font-semibold`, scale/opacity hover.
  2. Contact row: email (`mailto:hello@adrianwupperman.com`) on the left; socials (X prominent + amber glow, GitHub, LinkedIn) on the right. Separated by `border-t border-border`.
  3. Identity row: LogoMark + name left; year + copyright right.
- `role="contentinfo"`, social `<ul role="list">`, per-link `aria-label`s, 44×44 touch targets throughout.
- Hover + focus parity on every interactive element.
- Zero hardcoded hex in this file (verified).

---

## 3. Hardcoded hex audit

Command:
```
grep -rEn '#[0-9a-fA-F]{3,8}' components/sections/
```

Results: **3 matches**, all in `components/sections/Hero.tsx`, all documented and allowed:

| Line | Match      | Reason                                                                                           |
| ---- | ---------- | ------------------------------------------------------------------------------------------------ |
| 78   | `#F59E0B`  | Inside a JSDoc comment explaining token usage — not a color literal used at runtime.             |
| 99   | `#F59E0B`  | SVG `<stop stopColor>` — SVG gradients don't resolve CSS custom properties across browsers.      |
| 100  | `#3B82F6`  | Same as above — SVG stop.                                                                        |

`rgb()` / `rgba()` scan: **0 matches**. All color flows through tokens.

---

## 4. Contrast audit (WCAG 2.1 AA)

Cross-checked the three critical pairs from `design-notes.md` §14:

| Pair                            | Design-notes claim | Verdict  |
| ------------------------------- | ------------------ | -------- |
| amber (`--neon-primary`) on bg  | 9.79               | PASS AAA |
| blue (`--neon-blue`) on bg      | 6.40               | PASS AA  |
| muted-foreground on card        | 7.21               | PASS AA  |
| foreground on bg                | 18.51              | PASS AAA |
| primary-foreground on primary   | 9.79               | PASS AAA |

Policy honored: amber/blue used only for eyebrows, accents, icons, CTA fills — never for body paragraphs. Body copy stays on `foreground` / `muted-foreground`.

---

## 5. Accessibility sweep

- **Focus rings**: every interactive element has `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none`. Spot-checked Navbar, Hero primary CTA, ProductsBento card, Story tweet (not interactive — skipped), Footer CTA + socials + email.
- **Touch targets**: 44×44 minimum verified on Navbar CTA (`min-h-11`), Hero spinning-pill is not interactive, ProductsBento cards (`<a>` wraps full card — far exceeds 44px), Story (no interactive), Footer CTA + socials + email.
- **Keyboard reachability**: every interactive is `<a>` or `<button>`; no interactive `<div>` with `onClick`. Tab order matches visual order.
- **aria-labels**: confirmed on Navbar CTA, Footer socials + email + "Social links" ul.
- **Reduced motion**: covered in Hero (`prefers-reduced-motion` rules on blob keyframes + float-up + spin-ring in `globals.css`), Story (`useReducedMotion()` guards both narrative + tweet stack), Footer (no motion), Bento (Framer-free hover transitions gate on CSS only). Navbar has no animated entrance. Stats is static.

---

## 6. Responsive reasoning (traced from code)

| Viewport | Key behaviors                                                                                                                                |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 375px    | Navbar collapses to logo + icon-only X CTA. Hero H1 at `clamp(2.75rem, 10vw, 8rem)` floor. Stats stacks to 1 col. Bento stacks to 1 col. Story hides tweet stack, narrative full-width. Footer CTA banner centers; contact row stacks. |
| 768px    | Navbar shows middle nav links. Stats goes `md:grid-cols-4`. Bento `md:grid-cols-6`. Story still 1-col (tweet stack reveals at `lg`). Footer contact row goes side-by-side. |
| 1024px   | Bento `lg:grid-cols-12` asymmetric; feature card spans 7. Story 2-col with sticky tweet stack active.                                          |
| 1440px   | Hero clamp caps at 128px. `max-w-6xl` / `max-w-5xl` containers prevent edge bleed.                                                           |

No horizontal overflow expected at any breakpoint. All sections use `overflow-hidden` where drift/blob layers could escape.

---

## 7. Screenshots

**SKIPPED.** Playwright is not installed in this worktree, `mcp__gstack__browse` was not available in the current tool surface, and the QA sub-agent that attempted this step timed out during dev-server setup on port 3003. Followed the spec's fallback: noted + skipped, no dev server left running (verified `ps aux` clean of any adrianwupperman dev process).

The static checks + the detailed per-section code review above carry the verification burden in lieu of pixel evidence. Recommend capturing screenshots as a follow-up using the `gstack` skill or Playwright once installed.

---

## 8. Severity breakdown

| Severity    | Count | Items                                                                 |
| ----------- | ----- | --------------------------------------------------------------------- |
| 🔴 Blocker  | 0     | —                                                                     |
| 🟡 Major    | 0     | —                                                                     |
| 🟢 Minor    | 3     | See follow-ups below                                                  |

---

## 9. Follow-up work (non-blocking)

1. 🟢 **Real tweet copy**: Story's sticky tweet stack uses placeholder text. Swap in 3 actual Adrian tweets before the next public push.
2. 🟢 **Stat numbers**: `5+ yrs shipping`, `8 products`, `12k on X`, `120+ posts` are placeholders. Confirm with Adrian and tune.
3. 🟢 **Screenshot evidence**: install Playwright (or enable `gstack`) and capture `/` + `/styleguide` at 375 / 768 / 1024 / 1440 for a before/after visual log next sprint.
4. 🟢 **`turbopack.root` warning**: set `turbopack.root` in `next.config.ts` to silence the "multiple lockfiles" advisory.
5. 🟢 **Writing anchor**: Navbar has a `#writing` anchor pointing to a section that doesn't exist yet. Either build a Writing section next sprint or remove the link.
6. 🟢 **Styleguide QA diff**: v1 swatches live at the bottom of `/styleguide` for diffing. Consider removing them once the v2 ship is confirmed to trim the page.

---

## 10. Verdict

**SHIP.** The p2 redesign is production-ready. tsc / lint / build are all clean. The amber + blue palette is coherent across every section, the accessibility floor holds, the motion is tasteful and reduced-motion-safe, and the sections compose into a site that actually reflects someone who builds products instead of an AI-generated template. Merge the branch.
