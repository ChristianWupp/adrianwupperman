import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Styleguide — Adrian Wupperman",
  description:
    "Design system for adrianwupperman.com — v2 amber + electric blue palette with gradient, glass, and heavier glow utilities. v1 swatches kept below for diff.",
};

/* ------------------------------------------------------------------
   A single-route visual inventory of the design system.
   Every value here is bound to a CSS variable from globals.css —
   no hardcoded hex / oklch in this file. If a card looks wrong,
   the fix lives in `app/globals.css`, not here.

   v2 (April 2026): Palette pivoted from neon-green monochrome to an
   amber → electric blue gradient identity (cryptoflow-inspired). The
   v2 section sits at the top; the v1 swatches remain below so QA can
   diff old vs new at a glance.
   ------------------------------------------------------------------ */

type Swatch = {
  /** Display name shown in the card */
  name: string;
  /** Tailwind utility that binds to the token */
  utility: string;
  /** Raw CSS variable name (for documentation) */
  token: string;
  /** Short one-liner explaining intent */
  note: string;
  /** Optional foreground utility so the name stays legible on colored tiles */
  foreground?: string;
};

const surfaceSwatches: Swatch[] = [
  {
    name: "Background",
    utility: "bg-background",
    token: "--background",
    note: "Near-black. Slight cool undertone so neons feel native.",
    foreground: "text-foreground",
  },
  {
    name: "Foreground",
    utility: "bg-foreground",
    token: "--foreground",
    note: "Warm near-white. Never pure #fff — feels human.",
    foreground: "text-background",
  },
  {
    name: "Surface Sunken",
    utility: "bg-surface-sunken",
    token: "--surface-sunken",
    note: "Below the page. Used rarely — inset panels, wells.",
  },
  {
    name: "Card",
    utility: "bg-card",
    token: "--card",
    note: "Bento cards. One step above background.",
  },
  {
    name: "Surface Elevated",
    utility: "bg-surface-elevated",
    token: "--surface-elevated",
    note: "Hover, active bento tiles, menus.",
  },
  {
    name: "Popover",
    utility: "bg-popover",
    token: "--popover",
    note: "Floating menus, dialogs.",
  },
  {
    name: "Muted",
    utility: "bg-muted",
    token: "--muted",
    note: "Chips, disabled states, inline code.",
  },
  {
    name: "Border",
    utility: "bg-border",
    token: "--border",
    note: "Hairlines at 8% white.",
  },
];

/* v2 palette swatches — amber primary, electric blue, violet tertiary. */
const v2PaletteSwatches: Swatch[] = [
  {
    name: "Amber (primary)",
    utility: "bg-primary",
    token: "--primary / --neon-primary",
    note: "Signature amber. CTA fills, eyebrows, brand accent.",
    foreground: "text-primary-foreground",
  },
  {
    name: "Amber Soft",
    utility: "bg-neon-primary-soft",
    token: "--neon-primary-soft",
    note: "14% alpha wash — tinted card fills under amber eyebrows.",
    foreground: "text-neon-primary",
  },
  {
    name: "Electric Blue",
    utility: "bg-neon-blue",
    token: "--neon-blue",
    note: "Cryptoflow-style info accent. Gradient partner to amber.",
    foreground: "text-background",
  },
  {
    name: "Blue Soft",
    utility: "bg-neon-blue-soft",
    token: "--neon-blue-soft",
    note: "14% alpha wash for blue-tagged tiles.",
    foreground: "text-neon-blue",
  },
  {
    name: "Violet (tertiary)",
    utility: "bg-neon-violet",
    token: "--neon-violet",
    note: "Retained for Story timeline + narrative accents. Not in CTA system.",
    foreground: "text-background",
  },
  {
    name: "Violet Soft",
    utility: "bg-neon-violet-soft",
    token: "--neon-violet-soft",
    note: "Quiet violet wash — same role as v1.",
    foreground: "text-neon-violet",
  },
];

/* Gradient swatches — linear and soft, plus the radial wash. */
const gradientSwatches: Array<{
  name: string;
  className: string;
  token: string;
  note: string;
}> = [
  {
    name: "Amber → Blue",
    className: "bg-gradient-amber-blue",
    token: "--gradient-amber-blue",
    note: "Signature linear gradient (135°). CTA fills, ring strokes, hero accents.",
  },
  {
    name: "Amber → Blue · Soft",
    className: "bg-gradient-amber-blue-soft",
    token: "--gradient-amber-blue-soft",
    note: "Same gradient at 25% alpha. Feature-card washes and behind-glass glows.",
  },
  {
    name: "Radial Wash",
    className: "bg-neon-wash",
    token: "--gradient-amber-blue-radial",
    note: "Two-layer radial — amber top-left, blue mid-right. Hero/background only.",
  },
];

/* Kept from v1 so QA can diff. All six still resolve; *-primary and *-blue
   now visibly render in the v2 colors because the underlying tokens moved. */
const v1LegacyNeonSwatches: Swatch[] = [
  {
    name: "Neon Primary (v1 green → v2 amber)",
    utility: "bg-primary",
    token: "--primary / --neon-primary",
    note: "v1 was electric green; v2 is amber. Same utility, new token value.",
    foreground: "text-primary-foreground",
  },
  {
    name: "Neon Primary Soft",
    utility: "bg-neon-primary-soft",
    token: "--neon-primary-soft",
    note: "Wash variant — now amber-tinted.",
    foreground: "text-primary",
  },
  {
    name: "Neon Violet",
    utility: "bg-neon-violet",
    token: "--neon-violet",
    note: "Unchanged from v1. Narrative / Story only in v2.",
    foreground: "text-background",
  },
  {
    name: "Neon Violet Soft",
    utility: "bg-neon-violet-soft",
    token: "--neon-violet-soft",
    note: "Unchanged from v1.",
    foreground: "text-neon-violet",
  },
  {
    name: "Neon Blue (retuned)",
    utility: "bg-neon-blue",
    token: "--neon-blue",
    note: "Retuned to electric blue (#3B82F6) for the cryptoflow gradient.",
    foreground: "text-background",
  },
  {
    name: "Neon Blue Soft",
    utility: "bg-neon-blue-soft",
    token: "--neon-blue-soft",
    note: "Wash variant — follows the retuned blue.",
    foreground: "text-neon-blue",
  },
];

const semanticSwatches: Swatch[] = [
  {
    name: "Destructive",
    utility: "bg-destructive",
    token: "--destructive",
    note: "Delete, error states.",
    foreground: "text-destructive-foreground",
  },
  {
    name: "Success",
    utility: "bg-success",
    token: "--success",
    note: "Saved, live, deployed.",
    foreground: "text-success-foreground",
  },
  {
    name: "Warning",
    utility: "bg-warning",
    token: "--warning",
    note: "Pending, caution.",
    foreground: "text-warning-foreground",
  },
  {
    name: "Muted Foreground",
    utility: "bg-muted-foreground",
    token: "--muted-foreground",
    note: "Body-secondary copy. 70% L for AA over dark card.",
    foreground: "text-background",
  },
];

const spacingSteps: Array<{ label: string; varName: string; rem: string }> = [
  { label: "1", varName: "--space-1", rem: "0.25rem" },
  { label: "2", varName: "--space-2", rem: "0.5rem" },
  { label: "3", varName: "--space-3", rem: "0.75rem" },
  { label: "4", varName: "--space-4", rem: "1rem" },
  { label: "5", varName: "--space-5", rem: "1.25rem" },
  { label: "6", varName: "--space-6", rem: "1.5rem" },
  { label: "8", varName: "--space-8", rem: "2rem" },
  { label: "10", varName: "--space-10", rem: "2.5rem" },
  { label: "12", varName: "--space-12", rem: "3rem" },
  { label: "16", varName: "--space-16", rem: "4rem" },
  { label: "20", varName: "--space-20", rem: "5rem" },
  { label: "24", varName: "--space-24", rem: "6rem" },
];

const radii: Array<{ label: string; utility: string; token: string }> = [
  { label: "sm", utility: "rounded-sm", token: "--radius-sm" },
  { label: "md", utility: "rounded-md", token: "--radius-md" },
  { label: "lg", utility: "rounded-lg", token: "--radius-lg" },
  { label: "xl", utility: "rounded-xl", token: "--radius-xl" },
  { label: "2xl", utility: "rounded-2xl", token: "--radius-2xl" },
  { label: "3xl", utility: "rounded-3xl", token: "--radius-3xl" },
];

const shadows: Array<{
  name: string;
  className: string;
  note: string;
  token: string;
}> = [
  {
    name: "Card",
    className: "shadow-card",
    token: "--shadow-card",
    note: "Default grounding shadow for bento cards.",
  },
  {
    name: "Card Hover",
    className: "shadow-card-hover",
    token: "--shadow-card-hover",
    note: "Deeper on hover. Pairs with -translate-y-0.5.",
  },
  {
    name: "Glow Primary (Amber)",
    className: "shadow-glow-primary",
    token: "--shadow-glow-primary",
    note: "Signature amber halo. Heavier blur than v1 — hero CTA only.",
  },
  {
    name: "Glow Blue",
    className: "shadow-glow-blue",
    token: "--shadow-glow-blue",
    note: "Electric blue halo for informational tiles.",
  },
  {
    name: "Glow Cross",
    className: "shadow-glow-cross",
    token: "--shadow-glow-cross",
    note: "Amber ring + blue wash. The signature halo.",
  },
];

/* ------------------------------------------------------------------
   Styleguide page
   ------------------------------------------------------------------ */
export default function StyleguidePage() {
  return (
    <main className="min-h-screen bg-background pb-32 text-foreground">
      <Header />

      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pt-16 md:px-10">
        <Section
          title="Palette v2 — amber + blue"
          eyebrow="01"
          description="Amber as the signature (CTA fills, eyebrows, brand accent). Electric blue as the gradient partner (info accents, gradient halos). Violet retained as a quieter tertiary for the Story timeline."
        >
          <SwatchGrid items={v2PaletteSwatches} glow />
        </Section>

        <Section
          title="Gradients"
          eyebrow="02"
          description="Three flavors: hard linear, soft linear (25% alpha), and the two-layer radial wash used behind the hero."
        >
          <GradientShowcase items={gradientSwatches} />
        </Section>

        <Section
          title="Gradient border"
          eyebrow="03"
          description="Mask-composited 1.5px ring around any rounded container. Same recipe as cryptoflow's .gradient-border-btn — but routed through our CSS vars so tweaking --neon-primary updates every border."
        >
          <GradientBorderShowcase />
        </Section>

        <Section
          title="Glass"
          eyebrow="04"
          description="Frosted surfaces used for the floating nav and pill badges. Backed by oklch whites at 4–5% alpha + 20px backdrop blur."
        >
          <GlassShowcase />
        </Section>

        <Section
          title="Glow shadows"
          eyebrow="05"
          description="Heavier than v1 — 32px primary halo + 96px ambient wash. Rule still applies: one glow per viewport."
        >
          <ShadowShowcase />
        </Section>

        <Section
          title="Surfaces"
          eyebrow="06"
          description="Elevation ladder — sunken below the page, cards above, popovers on top."
        >
          <SwatchGrid items={surfaceSwatches} />
        </Section>

        <Section title="Semantic" eyebrow="07">
          <SwatchGrid items={semanticSwatches} />
        </Section>

        <Section
          title="Typography"
          eyebrow="08"
          description="Geist Sans across the stack. Tighter tracking at display sizes, generous leading for body."
        >
          <TypographyShowcase />
        </Section>

        <Section
          title="Spacing"
          eyebrow="09"
          description="4pt base. Tokens as 1x through 24x."
        >
          <SpacingRuler />
        </Section>

        <Section
          title="Radii"
          eyebrow="10"
          description="Bento cards use xl / 2xl. Pills use rounded-full. sm / md are for inline chrome."
        >
          <RadiiShowcase />
        </Section>

        <Section
          title="Bento grid"
          eyebrow="11"
          description="12-col desktop, 6-col tablet, 1-col mobile. Cards span asymmetrically. Each card leans on a gradient glow that signals its category."
        >
          <BentoSample />
        </Section>

        <Section
          title="Legacy — v1 neon swatches"
          eyebrow="12"
          description="Same six tiles as v1, rendered against the current tokens. Useful for diffing: the green tiles are now amber, the blue is retuned. If these match v2 above, the tokens are wired correctly."
        >
          <SwatchGrid items={v1LegacyNeonSwatches} glow />
        </Section>
      </div>
    </main>
  );
}

/* ------------------------------------------------------------------
   Section chrome
   ------------------------------------------------------------------ */

function Header() {
  return (
    <header className="border-b border-border bg-neon-wash">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 pb-16 pt-24 md:px-10">
        <span className="text-xs font-medium uppercase tracking-wider text-primary">
          adrianwupperman.com · design system · v2
        </span>
        <h1 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-tighter text-foreground md:text-6xl lg:text-7xl">
          Dark.{" "}
          <span className="bg-gradient-amber-blue bg-clip-text text-transparent">
            Amber → Blue.
          </span>{" "}
          Bento.
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          A tight design language built on CSS tokens. Amber signature +
          electric blue gradient partner, near-black as the stage, and a bento
          grid that breathes asymmetrically. v1 neon-green swatches kept at the
          bottom so QA can diff.
        </p>
      </div>
    </header>
  );
}

function Section({
  title,
  eyebrow,
  description,
  children,
}: {
  title: string;
  eyebrow: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-primary">
          <span className="tabular-nums">{eyebrow}</span>
          <span className="h-px w-10 bg-primary/60" aria-hidden />
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------
   Swatch grid
   ------------------------------------------------------------------ */

function SwatchGrid({
  items,
  glow = false,
}: {
  items: Swatch[];
  glow?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((swatch) => (
        <SwatchCard key={swatch.name} swatch={swatch} glow={glow} />
      ))}
    </div>
  );
}

function SwatchCard({ swatch, glow }: { swatch: Swatch; glow: boolean }) {
  // Glow only on the three *saturated* neon tiles (not the *-soft tints).
  const isSaturatedNeon =
    glow && !swatch.token.includes("soft") && swatch.token.includes("neon");
  const shadowClass = isSaturatedNeon
    ? swatch.token.includes("primary")
      ? "shadow-glow-primary"
      : swatch.token.includes("violet")
        ? "shadow-glow-violet"
        : "shadow-glow-blue"
    : "shadow-card";

  return (
    <div className="flex flex-col gap-3">
      <div
        className={`flex h-28 items-end justify-between rounded-2xl border border-border p-4 transition-shadow ${swatch.utility} ${swatch.foreground ?? "text-foreground"} ${shadowClass}`}
      >
        <span className="text-sm font-medium">{swatch.name}</span>
      </div>
      <div className="flex flex-col gap-1">
        <code className="text-xs text-foreground">{swatch.utility}</code>
        <code className="text-[11px] text-muted-foreground">
          {swatch.token}
        </code>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {swatch.note}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Gradient, gradient-border, and glass showcases
   ------------------------------------------------------------------ */

function GradientShowcase({
  items,
}: {
  items: Array<{
    name: string;
    className: string;
    token: string;
    note: string;
  }>;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((g) => (
        <div key={g.token} className="flex flex-col gap-3">
          <div
            className={`h-32 rounded-2xl border border-border ${g.className}`}
            aria-hidden
          />
          <div className="flex flex-col gap-1">
            <code className="text-xs text-foreground">{g.className}</code>
            <code className="text-[11px] text-muted-foreground">{g.token}</code>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {g.note}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function GradientBorderShowcase() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {/* Pill button — the primary CTA pattern. */}
      <button
        type="button"
        className="gradient-border rounded-full bg-background px-6 py-2.5 text-sm font-semibold text-foreground transition-transform duration-150 ease-out hover:scale-[1.02]"
      >
        Get started
      </button>

      {/* Larger pill — hero-scale CTA. */}
      <button
        type="button"
        className="gradient-border rounded-full bg-background px-8 py-3 text-base font-semibold text-foreground transition-transform duration-150 ease-out hover:scale-[1.02]"
      >
        Follow on X
      </button>

      {/* Square-edged card with gradient border — for bento featured tiles. */}
      <div className="gradient-border [--gb-width:2px] flex h-32 w-56 flex-col justify-between rounded-2xl bg-card p-5">
        <span className="text-[11px] font-medium uppercase tracking-wider text-primary">
          Featured
        </span>
        <p className="text-sm text-foreground">
          Gradient-bordered card. 2px stroke via <code>--gb-width</code>.
        </p>
      </div>

      {/* Badge pill — narrative callout. */}
      <span className="gradient-border inline-flex items-center gap-2 rounded-full bg-background px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-foreground">
        <span
          aria-hidden
          className="size-2 rounded-full bg-gradient-amber-blue"
        />
        Shipping now
      </span>
    </div>
  );
}

function GlassShowcase() {
  return (
    <div className="flex flex-col gap-6">
      {/* Pill — simulated floating nav. */}
      <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-neon-wash p-8">
        <div className="flex flex-wrap items-center gap-4">
          <nav
            className="glass-pill flex items-center gap-6 px-6 py-2.5"
            aria-label="Glass pill sample"
          >
            <span className="font-mono text-sm font-semibold text-foreground">
              AW
            </span>
            <span className="hidden h-4 w-px bg-border md:block" aria-hidden />
            <a
              href="#products"
              className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground md:inline"
            >
              Products
            </a>
            <a
              href="#story"
              className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground md:inline"
            >
              Story
            </a>
            <button
              type="button"
              className="gradient-border rounded-full bg-background px-4 py-1.5 text-xs font-semibold text-foreground"
            >
              Follow
            </button>
          </nav>

          {/* Spinning ring + label — cryptoflow hero pill replica. */}
          <div className="glass-pill flex items-center gap-3 px-5 py-2.5">
            <svg
              className="size-5"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <defs>
                <linearGradient
                  id="sg-ring"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="oklch(0.78 0.17 70)" />
                  <stop offset="100%" stopColor="oklch(0.66 0.18 258)" />
                </linearGradient>
              </defs>
              <circle
                cx="16"
                cy="16"
                r="12"
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="3"
                fill="none"
              />
              <path
                className="animate-spin-ring"
                d="M 16 4 A 12 12 0 0 1 28 16"
                stroke="url(#sg-ring)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <span className="text-xs font-medium tracking-wide text-foreground">
              Shipping in public
            </span>
          </div>
        </div>
      </div>

      {/* Glass card — squared surface for dialogs / feature blocks. */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="glass-card p-8">
          <span className="text-[11px] font-medium uppercase tracking-wider text-primary">
            Glass card
          </span>
          <p className="mt-3 text-base leading-relaxed text-foreground">
            A frosted slab. 4% white fill, 20px blur, hairline border, and a
            grounded card shadow. Sits over any background — the hero wash,
            video, or plain dark.
          </p>
        </div>
        <div className="glass-card p-8">
          <span className="text-[11px] font-medium uppercase tracking-wider text-neon-blue">
            Glass card · blue accent
          </span>
          <p className="mt-3 text-base leading-relaxed text-foreground">
            Same surface, different eyebrow. Accent colors swap without touching
            the glass itself — keep the chrome consistent, let the label do the
            signaling.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Typography showcase
   ------------------------------------------------------------------ */

function TypographyShowcase() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-8 shadow-card">
        <TypeRow meta="Display 3xl · clamp(3rem → 144px) · tracking -0.04em">
          <p
            className="font-semibold leading-[0.95] tracking-tighter"
            style={{ fontSize: "var(--text-display-3xl)" }}
          >
            Build in public.
          </p>
        </TypeRow>
        <TypeRow meta="Display 2xl · clamp(2.75rem → 120px)">
          <p
            className="font-semibold leading-[0.95] tracking-tighter"
            style={{ fontSize: "var(--text-display-2xl)" }}
          >
            Adrian Wupperman
          </p>
        </TypeRow>
        <TypeRow meta="H1 · 48 · tracking -0.02em">
          <h1 className="text-5xl font-semibold tracking-tight">
            Products that felt worth making.
          </h1>
        </TypeRow>
        <TypeRow meta="H2 · 32 · tracking -0.02em">
          <h2 className="text-3xl font-semibold tracking-tight">
            A designer who writes code.
          </h2>
        </TypeRow>
      </div>

      <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-8 shadow-card">
        <TypeRow meta="Body · 16 · leading 1.7">
          <p className="max-w-prose text-base leading-relaxed text-foreground">
            Hi, I&apos;m Adrian. I build small products on the internet. I care
            about craft, and about the tiny details that make a thing feel
            alive. If any of that sounds like your kind of trouble, we&apos;ll
            get along.
          </p>
        </TypeRow>
        <TypeRow meta="Body · secondary · muted-foreground">
          <p className="max-w-prose text-base leading-relaxed text-muted-foreground">
            Most of what I ship starts as a Twitter thread and ends as something
            I&apos;d miss if it disappeared. Subscribe to follow the next one.
          </p>
        </TypeRow>
        <TypeRow meta="Eyebrow · 12 · uppercase · tracking 0.1em">
          <p className="text-xs font-medium uppercase tracking-[0.1em] text-primary">
            Currently Shipping
          </p>
        </TypeRow>
        <TypeRow meta="Gradient text clip · display headline">
          <p className="bg-gradient-amber-blue bg-clip-text text-4xl font-semibold tracking-tight text-transparent">
            Where wealth takes shape.
          </p>
        </TypeRow>
        <TypeRow meta="Mono · 13 · Geist Mono">
          <code className="rounded-md bg-muted px-2 py-1 font-mono text-[13px] text-foreground">
            bun dev --port 3010
          </code>
        </TypeRow>
      </div>
    </div>
  );
}

function TypeRow({
  meta,
  children,
}: {
  meta: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
        {meta}
      </span>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------
   Spacing ruler
   ------------------------------------------------------------------ */

function SpacingRuler() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-card">
      {spacingSteps.map((step) => (
        <div key={step.varName} className="flex items-center gap-4">
          <span className="w-20 text-xs tabular-nums text-muted-foreground">
            space-{step.label}
          </span>
          <div
            className="h-4 rounded-sm bg-primary/70"
            style={{ width: `var(${step.varName})` }}
            aria-hidden
          />
          <span className="text-xs text-muted-foreground">{step.rem}</span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------
   Radii
   ------------------------------------------------------------------ */

function RadiiShowcase() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {radii.map((r) => (
        <div key={r.label} className="flex flex-col items-center gap-3">
          <div
            className={`h-20 w-20 border border-border bg-card shadow-card ${r.utility}`}
            aria-hidden
          />
          <div className="flex flex-col items-center gap-0.5">
            <code className="text-xs text-foreground">{r.utility}</code>
            <code className="text-[11px] text-muted-foreground">{r.token}</code>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------
   Shadow / glow
   ------------------------------------------------------------------ */

function ShadowShowcase() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
      {shadows.map((s) => (
        <div
          key={s.token}
          className={`flex h-40 flex-col justify-between rounded-2xl border border-border bg-card p-5 ${s.className}`}
        >
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {s.name}
          </span>
          <div className="flex flex-col gap-1">
            <code className="text-xs text-foreground">{s.className}</code>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {s.note}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------
   Bento sample
   Grid rules (also in design-notes.md):
   - 12-col desktop (>= lg, 1024px)
   - 6-col tablet  (>= md, 768px)
   - 1-col mobile
   - Rows: auto, min-height set per card for visual rhythm.
   - 6 sample tiles cover: 6x2, 3x2, 3x2, 4x1, 4x1, 4x1.
   ------------------------------------------------------------------ */

function BentoSample() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12 lg:gap-5">
      <BentoCard
        className="md:col-span-6 lg:col-span-6 lg:row-span-2"
        accent="cross"
        eyebrow="Now"
        title="Shipping something small every week."
        body="The cross-gradient halo — amber ring + blue wash. Reserved for the hero / featured tile, one per viewport."
        minHeight="min-h-64 md:min-h-80"
      />
      <BentoCard
        className="md:col-span-3 lg:col-span-3 lg:row-span-2"
        accent="primary"
        eyebrow="Build"
        title="Tooling, small products."
        body="Amber glow. Primary signature halo — use on CTA-adjacent tiles."
        minHeight="min-h-64 md:min-h-80"
      />
      <BentoCard
        className="md:col-span-3 lg:col-span-3 lg:row-span-2"
        accent="blue"
        eyebrow="Writing"
        title="Twitter-first. Blog second."
        body="Electric blue glow for informational tiles — writing, archives, links."
        minHeight="min-h-64 md:min-h-80"
      />
      <BentoCard
        className="md:col-span-2 lg:col-span-4"
        accent="none"
        eyebrow="Stack"
        title="Next.js · Tailwind · shadcn"
        body="Neutral tile. The grid can breathe without every card shouting."
      />
      <BentoCard
        className="md:col-span-2 lg:col-span-4"
        accent="primary-soft"
        eyebrow="Open"
        title="Open-source where it makes sense."
        body="Soft-tinted amber — same signature, dialed down to a wash."
      />
      <BentoCard
        className="md:col-span-2 lg:col-span-4"
        accent="none"
        eyebrow="Links"
        title="Say hi →"
        body="Footer-adjacent CTA tile. Links out to X, GitHub, email."
      />
    </div>
  );
}

type BentoAccent =
  | "primary"
  | "violet"
  | "blue"
  | "cross"
  | "primary-soft"
  | "none";

function BentoCard({
  className = "",
  accent,
  eyebrow,
  title,
  body,
  minHeight = "",
}: {
  className?: string;
  accent: BentoAccent;
  eyebrow: string;
  title: string;
  body: string;
  minHeight?: string;
}) {
  const glowClass =
    accent === "primary"
      ? "shadow-glow-primary"
      : accent === "violet"
        ? "shadow-glow-violet"
        : accent === "blue"
          ? "shadow-glow-blue"
          : accent === "cross"
            ? "shadow-glow-cross"
            : "shadow-card";

  const eyebrowClass =
    accent === "primary" || accent === "primary-soft" || accent === "cross"
      ? "text-primary"
      : accent === "violet"
        ? "text-neon-violet"
        : accent === "blue"
          ? "text-neon-blue"
          : "text-muted-foreground";

  const bgClass =
    accent === "primary-soft" ? "bg-neon-primary-soft" : "bg-card";

  return (
    <article
      className={`group relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-border p-6 transition-shadow duration-300 hover:shadow-card-hover md:p-8 ${bgClass} ${glowClass} ${minHeight} ${className}`}
    >
      <span
        className={`text-[11px] font-medium uppercase tracking-wider ${eyebrowClass}`}
      >
        {eyebrow}
      </span>
      <div className="flex flex-col gap-3">
        <h3 className="text-xl font-semibold leading-tight tracking-tight text-foreground md:text-2xl">
          {title}
        </h3>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
          {body}
        </p>
      </div>
    </article>
  );
}
