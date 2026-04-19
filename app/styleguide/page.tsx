import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Styleguide — Adrian Wupperman",
  description:
    "Design system for adrianwupperman.com — dark + neon tokens, typography, spacing, radii, shadows, and the bento grid base.",
};

/* ------------------------------------------------------------------
   A single-route visual inventory of the design system.
   Every value here is bound to a CSS variable from globals.css —
   no hardcoded hex / oklch in this file. If a card looks wrong,
   the fix lives in `app/globals.css`, not here.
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

const neonSwatches: Swatch[] = [
  {
    name: "Neon Primary",
    utility: "bg-primary",
    token: "--primary / --neon-primary",
    note: "Signature electric green. Headings, CTAs, brand accent.",
    foreground: "text-primary-foreground",
  },
  {
    name: "Neon Primary Soft",
    utility: "bg-neon-primary-soft",
    token: "--neon-primary-soft",
    note: "12% alpha wash — tinted card fills.",
    foreground: "text-primary",
  },
  {
    name: "Neon Violet",
    utility: "bg-neon-violet",
    token: "--neon-violet",
    note: "Secondary accent. Story-section highlights.",
    foreground: "text-background",
  },
  {
    name: "Neon Violet Soft",
    utility: "bg-neon-violet-soft",
    token: "--neon-violet-soft",
    note: "Card glow behind violet-tagged bento tiles.",
    foreground: "text-neon-violet",
  },
  {
    name: "Neon Blue",
    utility: "bg-neon-blue",
    token: "--neon-blue",
    note: "Tertiary. Links, informational accents.",
    foreground: "text-background",
  },
  {
    name: "Neon Blue Soft",
    utility: "bg-neon-blue-soft",
    token: "--neon-blue-soft",
    note: "Card glow behind blue-tagged bento tiles.",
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
    name: "Glow Primary",
    className: "shadow-glow-primary",
    token: "--shadow-glow-primary",
    note: "Signature green halo. Used on featured card / CTA.",
  },
  {
    name: "Glow Violet",
    className: "shadow-glow-violet",
    token: "--shadow-glow-violet",
    note: "Violet halo for secondary highlight.",
  },
  {
    name: "Glow Blue",
    className: "shadow-glow-blue",
    token: "--shadow-glow-blue",
    note: "Cool halo for informational tiles.",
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
          title="Palette"
          eyebrow="01"
          description="A near-black surface, a warm near-white, and an electric-green signature. Violet and blue play support."
        >
          <SwatchGrid items={surfaceSwatches} />
        </Section>

        <Section
          title="Neon accents"
          eyebrow="02"
          description="Full-saturation only for accents, headings, and small highlights. *-soft variants are 12% alpha tints — safe under any body copy."
        >
          <SwatchGrid items={neonSwatches} glow />
        </Section>

        <Section title="Semantic" eyebrow="03">
          <SwatchGrid items={semanticSwatches} />
        </Section>

        <Section
          title="Typography"
          eyebrow="04"
          description="Geist Sans across the stack. Tighter tracking at display sizes, generous leading for body."
        >
          <TypographyShowcase />
        </Section>

        <Section
          title="Spacing"
          eyebrow="05"
          description="4pt base. Tokens as 1x, 2x, 3x, 4x, 5x, 6x, 8x, 10x, 12x, 16x, 20x, 24x."
        >
          <SpacingRuler />
        </Section>

        <Section
          title="Radii"
          eyebrow="06"
          description="Bento cards use xl / 2xl. Pills use 3xl. sm / md are for inline chrome."
        >
          <RadiiShowcase />
        </Section>

        <Section
          title="Elevation & glow"
          eyebrow="07"
          description="Three glow shadows (primary / violet / blue) + a grounded card shadow. Use glow sparingly — hero and featured bento only."
        >
          <ShadowShowcase />
        </Section>

        <Section
          title="Bento grid"
          eyebrow="08"
          description="12-col desktop, 6-col tablet, 1-col mobile. Cards span asymmetrically. Each card leans on a neon glow that signals its category."
        >
          <BentoSample />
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
          adrianwupperman.com · design system
        </span>
        <h1 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-tighter text-foreground md:text-6xl lg:text-7xl">
          Dark. Neon. <span className="text-primary">Bento.</span>
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          A tight design language built on CSS tokens. Electric green as the
          signature accent, near-black as the stage, and a bento grid that
          breathes asymmetrically. This page exists so the rest of the site has
          a single source of truth to point at.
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
        <SwatchCard key={swatch.token} swatch={swatch} glow={glow} />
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
   Typography showcase
   ------------------------------------------------------------------ */

function TypographyShowcase() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-8 shadow-card">
        <TypeRow meta="Display · 72 · tracking -0.04em · leading 0.95">
          <p className="text-[72px] font-semibold leading-[0.95] tracking-tighter">
            Build in public.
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
        <TypeRow meta="H3 · 22 · tracking -0.01em">
          <h3 className="text-[22px] font-medium tracking-tight">
            The story so far.
          </h3>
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
        <TypeRow meta="Small · 13 · tracking 0.025em">
          <p className="text-[13px] tracking-wide text-muted-foreground">
            Footnote, metadata, or caption.
          </p>
        </TypeRow>
        <TypeRow meta="Eyebrow · 12 · uppercase · tracking 0.1em">
          <p className="text-xs font-medium uppercase tracking-[0.1em] text-primary">
            Currently Shipping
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
        accent="primary"
        eyebrow="Now"
        title="Shipping something small every week."
        body="A reminder that momentum is built one small thing at a time. The primary neon lives on the hero card — the brand beacon."
        minHeight="min-h-64 md:min-h-80"
      />
      <BentoCard
        className="md:col-span-3 lg:col-span-3 lg:row-span-2"
        accent="violet"
        eyebrow="Story"
        title="From designer to shipped."
        body="A quieter tile with a violet glow — used for story-style content. Still the same grid, different rhythm."
        minHeight="min-h-64 md:min-h-80"
      />
      <BentoCard
        className="md:col-span-3 lg:col-span-3 lg:row-span-2"
        accent="blue"
        eyebrow="Writing"
        title="Twitter-first. Blog second."
        body="Blue glow for informational tiles — writing, archives, links."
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
        body="Soft-tinted primary — same neon, dialed down to a wash."
      />
      <BentoCard
        className="md:col-span-2 lg:col-span-4"
        accent="none"
        eyebrow="Links"
        title="Say hi →"
        body="Footer-adjacent CTA tile. Links out to Twitter, GitHub, email."
      />
    </div>
  );
}

type BentoAccent = "primary" | "violet" | "blue" | "primary-soft" | "none";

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
          : "shadow-card";

  const eyebrowClass =
    accent === "primary" || accent === "primary-soft"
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
