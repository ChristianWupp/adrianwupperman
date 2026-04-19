import {
  ArrowUpRight,
  Bot,
  Rocket,
  Rss,
  Terminal,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { products, type Product } from "@/lib/products";

/* ------------------------------------------------------------------
   ProductsBento — asymmetric 5-card grid under the Hero (p2-t5 rework).

   Visual vocabulary (v2 amber + electric blue):
     - Cards sit on a `glass-card` surface (5% white fill, 20px blur,
       hairline ring) so the bento reads as one floating slab.
     - Default: no gradient border, no glow — a quiet slab.
     - Hover / focus: the amber→blue `gradient-border` ring FADES IN via
       a sibling overlay (opacity 0 → 1), the card nudges up + scales
       ~1.015, and (on the two "glow-candidate" cards) a halo ignites.
     - The FIRST `primary` card is the feature card — wider, taller,
       taller visual area, lit with `shadow-glow-primary` (amber). The
       FIRST `violet` card (pivoted visually to the blue halo for v2)
       gets `shadow-glow-blue`. Every other card gets `shadow-card-hover`
       plus the gradient-border reveal — discipline §9.

   Layout (12-col desktop → 6-col tablet → stacked mobile):
       Desktop row 1 : [ feature 7 × 2 rows  ][ card 5       ]
       Desktop row 2 :                        [ card 5       ]
       Desktop row 3 : [ card 6            ][ card 6          ]
       Tablet  row 1 : [ 6 ] [ 3 3 ] [ 3 3 ] ...  (collapses cleanly)
       Mobile        : single column, source order.

   Motion:
     - All transitions transform + shadow + opacity + border — no
       layout shift. CLS stays well under 0.1.
     - Feature card background blob reuses the Hero `animate-blob-drift`
       keyframes (globals.css) with reduced-motion honored.
     - 240ms ease-out across the whole section for a unified feel.
   ------------------------------------------------------------------ */

// Per-product icon map. Icons live here (not in `lib/products.ts`) to
// keep the data file free of React imports.
const ICONS: Record<Product["id"], LucideIcon> = {
  sidewinder: Terminal,
  tinyagent: Bot,
  "signal-weekly": Rss,
  lattice: Waypoints,
  shipcraft: Rocket,
};

// Fallback icon — used if we ever add a product to the data file
// and forget to wire up its icon here. Keeps the UI from blowing up.
const FALLBACK_ICON: LucideIcon = Terminal;

/* ------------------------------------------------------------------
   Per-card grid spans (index-driven).

   Desktop 12-col:
     0 feature : col-span-7 row-span-2  → the hero card
     1 (A)     : col-span-5
     2 (B)     : col-span-5
     3 (C)     : col-span-6
     4 (D)     : col-span-6

   Tablet 6-col:
     0 feature : col-span-6
     1, 2      : col-span-3 each
     3, 4      : col-span-3 each

   Mobile: single column, stacked (the grid's base `grid-cols-1`
   handles this — no per-card override needed).
   ------------------------------------------------------------------ */
const SPAN_CLASSES = [
  "md:col-span-6 lg:col-span-7 lg:row-span-2",
  "md:col-span-3 lg:col-span-5",
  "md:col-span-3 lg:col-span-5",
  "md:col-span-3 lg:col-span-6",
  "md:col-span-3 lg:col-span-6",
];

// Min-height per card so the grid has a stable baseline before any
// content loads. CLS guard — reserves footprint so lazy content cannot
// push layout. Feature card is taller on both breakpoints so its
// decorative blob area has room to breathe.
const MIN_HEIGHTS = [
  "min-h-[26rem] md:min-h-[28rem] lg:min-h-[34rem]",
  "min-h-[18rem] lg:min-h-[16rem]",
  "min-h-[18rem] lg:min-h-[16rem]",
  "min-h-[18rem] lg:min-h-[15rem]",
  "min-h-[18rem] lg:min-h-[15rem]",
];

export function ProductsBento() {
  // Enforce the "one glow at a time" rule per accent: only the first
  // primary and the first violet card earn a hover glow. Everything
  // else uses the subtler elevate + gradient-border reveal.
  const firstPrimaryIndex = products.findIndex((p) => p.accent === "primary");
  const firstVioletIndex = products.findIndex((p) => p.accent === "violet");

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className={cn(
        "relative isolate w-full",
        "px-6 py-24 sm:px-10 sm:py-28 lg:px-16 lg:py-32"
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 sm:gap-12 lg:gap-16">
        <header className="flex flex-col gap-3">
          <span className="font-mono text-[0.7rem] tracking-wider text-neon-primary uppercase sm:text-xs">
            Products
          </span>
          <h2
            id="products-heading"
            className={cn(
              "font-display font-semibold text-balance text-foreground",
              "text-[clamp(2rem,5vw,3.5rem)] leading-tight tracking-tight"
            )}
          >
            What I&rsquo;m building.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A small, opinionated stack of projects. Some are live, some are in
            progress, and one is still just a note in a file.
          </p>
        </header>

        <ul
          role="list"
          className={cn(
            "grid grid-cols-1 gap-4",
            "md:grid-cols-6",
            "lg:grid-cols-12 lg:gap-5"
          )}
        >
          {products.map((product, index) => {
            const canGlow =
              index === firstPrimaryIndex || index === firstVioletIndex;
            const isFeature = index === firstPrimaryIndex;
            return (
              <li
                key={product.id}
                className={cn(
                  "col-span-1",
                  SPAN_CLASSES[index] ?? "lg:col-span-4"
                )}
              >
                <ProductCard
                  product={product}
                  icon={ICONS[product.id] ?? FALLBACK_ICON}
                  canGlow={canGlow}
                  isFeature={isFeature}
                  minHeight={MIN_HEIGHTS[index] ?? "min-h-[18rem]"}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   ProductCard — one bento tile.

   Composition over inheritance: every visual decision reads off the
   `product.accent` field, the `canGlow` flag, and the `isFeature`
   flag the section hands down. The card has no opinion about where
   it lives in the grid.
   ------------------------------------------------------------------ */

type AccentTheme = {
  /** Hover glow shadow utility. Only applied when `canGlow` is true. */
  glowClass: string;
  /** Neon colour used for the eyebrow + icon + tag. */
  accentText: string;
  /** Soft wash behind the icon chip. Doubles as a quiet card tint. */
  iconBg: string;
  /** Hairline on the icon chip. */
  iconBorder: string;
};

/* Accent → theme mapping.

   Decision: violet is pivoted visually to the BLUE halo for the v2
   palette. Rationale — the site identity is "amber → blue gradient"
   and the two-glow cross (primary=amber, violet=blue) reads as the
   signature gradient painted across the bento. The violet token still
   exists (Story timeline uses it); we simply don't paint a violet halo
   on the product cards in v2. Documented in the p2-t5 commit message.
   Blue-accent cards also use the blue halo class so the composition
   is internally consistent if the data file ever pivots.
   ------------------------------------------------------------------ */
const ACCENT_THEMES: Record<Product["accent"], AccentTheme> = {
  primary: {
    glowClass:
      "group-hover:shadow-glow-primary group-focus-visible:shadow-glow-primary",
    accentText: "text-neon-primary",
    iconBg: "bg-neon-primary-soft",
    iconBorder: "border-neon-primary/30",
  },
  violet: {
    // v2 pivot: violet cards glow BLUE so the bento reads as amber→blue.
    glowClass:
      "group-hover:shadow-glow-blue group-focus-visible:shadow-glow-blue",
    accentText: "text-neon-violet",
    iconBg: "bg-neon-violet-soft",
    iconBorder: "border-neon-violet/30",
  },
  blue: {
    glowClass:
      "group-hover:shadow-glow-blue group-focus-visible:shadow-glow-blue",
    accentText: "text-neon-blue",
    iconBg: "bg-neon-blue-soft",
    iconBorder: "border-neon-blue/30",
  },
};

function ProductCard({
  product,
  icon: Icon,
  canGlow,
  isFeature,
  minHeight,
}: {
  product: Product;
  icon: LucideIcon;
  canGlow: boolean;
  isFeature: boolean;
  minHeight: string;
}) {
  const theme = ACCENT_THEMES[product.accent];
  const isExternal = /^https?:\/\//i.test(product.href);

  // Feature card uses rounded-3xl and larger padding for a bolder look.
  const radiusClass = isFeature ? "rounded-3xl" : "rounded-2xl";
  const padClass = isFeature ? "p-7 sm:p-10" : "p-6 sm:p-8";

  return (
    <a
      href={product.href}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : null)}
      className={cn(
        // Layout — flex column so we can pin the CTA chevron bottom-right
        // while the title / body flow from the top.
        "group relative flex h-full flex-col justify-between gap-8 overflow-hidden",
        // Shape — glass-card utility gives the 5% fill + 20px blur + 8%
        // hairline in one shot (p2-t1). The utility also sets a base
        // box-shadow we override on hover via the glow/elevation classes.
        "glass-card",
        radiusClass,
        padClass,
        minHeight,
        // Motion — transform + shadow + border + background only; never
        // width/height. 240ms ease-out across every animated prop.
        "transition-[transform,box-shadow,border-color,background-color] duration-[240ms] ease-out will-change-transform",
        // Hover — every card lifts; glow vs. elevate split by one-glow rule.
        "hover:-translate-y-0.5 hover:scale-[1.015]",
        "focus-visible:-translate-y-0.5 focus-visible:scale-[1.015]",
        canGlow
          ? theme.glowClass
          : "hover:shadow-card-hover focus-visible:shadow-card-hover",
        // Focus ring for keyboard users — still visible, but secondary
        // to the gradient-border reveal painted by the sibling overlay.
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      )}
    >
      {/* Gradient-border reveal overlay.
          Option A from the spec: a sibling inset-0 span with the
          `gradient-border` utility, default `opacity-0`, fading to 1
          on hover/focus. The mask-composite ring paints inside the
          card's border-radius so the amber→blue ring wraps the tile
          exactly. pointer-events-none so it doesn't steal clicks. */}
      <span
        aria-hidden
        className={cn(
          "gradient-border pointer-events-none absolute inset-0",
          radiusClass,
          "opacity-0 transition-opacity duration-[240ms] ease-out",
          "group-hover:opacity-100 group-focus-visible:opacity-100"
        )}
      />

      {/* Feature card decorative layer — soft amber+blue radial blob
          behind the content. Uses the signature `bg-gradient-amber-blue-radial`
          token so the wash matches the Hero. `animate-blob-drift` is the
          shared 24s drift keyframe from Hero (globals.css); it respects
          `prefers-reduced-motion` (keyframe is muted there). Kept at low
          opacity + `mix-blend-screen` so text contrast stays safe. */}
      {isFeature ? (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute -inset-10 -z-10",
            "bg-gradient-amber-blue-radial opacity-60 mix-blend-screen",
            "animate-blob-drift"
          )}
        />
      ) : null}

      {/* Top row — icon + tag */}
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden
          className={cn(
            "inline-flex items-center justify-center rounded-xl border",
            isFeature ? "size-12" : "size-11",
            theme.iconBg,
            theme.iconBorder
          )}
        >
          <Icon
            className={cn(isFeature ? "size-6" : "size-5", theme.accentText)}
            strokeWidth={1.75}
          />
        </span>

        {product.tag ? (
          <span
            className={cn(
              "rounded-full border border-border bg-surface-elevated px-2.5 py-1",
              "font-mono text-[0.65rem] tracking-wider uppercase",
              theme.accentText
            )}
          >
            {product.tag}
          </span>
        ) : null}
      </div>

      {/* Text stack — title, description, bottom-right CTA glyph.
          The CTA glyph lives in a `justify-between` column with a
          spacer so the bottom chevron sits at card bottom-right. */}
      <div className="flex flex-1 flex-col">
        <div className="flex flex-col gap-3">
          <h3
            className={cn(
              "font-display font-semibold text-foreground leading-tight tracking-tight",
              isFeature ? "text-3xl sm:text-4xl" : "text-xl sm:text-[1.5rem]"
            )}
          >
            {product.title}
          </h3>
          <p
            className={cn(
              "max-w-prose text-muted-foreground leading-relaxed",
              isFeature ? "text-base sm:text-lg" : "text-sm sm:text-base"
            )}
          >
            {product.description}
          </p>
        </div>

        {/* Spacer pushes the CTA row to the card's bottom when the
            feature card's taller footprint leaves extra vertical room. */}
        <div className="flex-1" aria-hidden />

        <div className="mt-6 flex items-end justify-between gap-4">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-medium",
              theme.accentText,
              "opacity-80 transition-opacity duration-[240ms] ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
            )}
          >
            {isExternal ? "Visit" : "Read more"}
          </span>

          <ArrowUpRight
            aria-hidden
            className={cn(
              "size-6 shrink-0 text-muted-foreground",
              "transition-[transform,color] duration-[240ms] ease-out",
              "group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
              "group-focus-visible:text-foreground group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
            )}
          />
        </div>
      </div>
    </a>
  );
}
