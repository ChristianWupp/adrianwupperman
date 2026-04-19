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
   ProductsBento — the asymmetric 5-card grid sitting under the Hero.

   Design-notes §8 drives the layout:
     - >= 1024px : 12-col grid with non-uniform spans.
     - >=  768px : 6-col grid, spans collapsed.
     - <   768px : single column; cards stack in source order.

   Glow discipline (design-notes §9):
     - At most two cards carry a neon glow per viewport. The first
       `primary` and the first `violet` card light up on hover; the
       rest lift with a deeper card shadow + brightened border so the
       bento never feels like a Christmas tree.

   Every interactive surface uses CSS transitions only (no Framer
   Motion). Transforms + opacity + box-shadow — nothing that moves
   layout — so CLS stays well under 0.1.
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

// Desktop (12-col) + tablet (6-col) span for each card. Index-driven
// so reordering `products` reshapes the grid. The layout is:
//
//   Desktop row 1 : [ 7 ][    5    ]
//   Desktop row 2 : [  5 ][ 4 ][ 3 ]
//   Tablet  row 1 : [    6     ]
//   Tablet  row 2 : [ 3 ][ 3 ]
//   Tablet  row 3 : [ 3 ][ 3 ]
//
// The two-row desktop rhythm breaks the "uniform 3-col grid" trap and
// mirrors the asymmetric pattern called out in design-notes §8.
const SPAN_CLASSES = [
  "md:col-span-6 lg:col-span-7 lg:row-span-2",
  "md:col-span-3 lg:col-span-5",
  "md:col-span-3 lg:col-span-5",
  "md:col-span-3 lg:col-span-4",
  "md:col-span-3 lg:col-span-3",
];

// Min-height per card so the grid has a stable baseline before any
// content loads. Prevents CLS by reserving the footprint.
const MIN_HEIGHTS = [
  "min-h-[22rem] lg:min-h-[28rem]",
  "min-h-[18rem] lg:min-h-[22rem]",
  "min-h-[18rem] lg:min-h-[22rem]",
  "min-h-[18rem] lg:min-h-[13rem]",
  "min-h-[18rem] lg:min-h-[13rem]",
];

export function ProductsBento() {
  // Enforce the "one glow at a time" rule: only the first primary and
  // first violet card earn a hover glow. Everything else uses the
  // subtler elevate + border treatment.
  const firstPrimaryIndex = products.findIndex((p) => p.accent === "primary");
  const firstVioletIndex = products.findIndex((p) => p.accent === "violet");

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className={cn(
        "relative isolate w-full",
        "px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-32"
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

   Composition over inheritance: every visual decision here reads off
   the `product.accent` field and the `canGlow` flag the section hands
   down. The card itself has no opinion about where it lives in the
   grid.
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
  /** Gradient token for the non-glow hover wash. */
  washFrom: string;
};

const ACCENT_THEMES: Record<Product["accent"], AccentTheme> = {
  primary: {
    glowClass: "group-hover:shadow-glow-primary",
    accentText: "text-neon-primary",
    iconBg: "bg-neon-primary-soft",
    iconBorder: "border-neon-primary/25",
    washFrom: "from-neon-primary-soft",
  },
  violet: {
    glowClass: "group-hover:shadow-glow-violet",
    accentText: "text-neon-violet",
    iconBg: "bg-neon-violet-soft",
    iconBorder: "border-neon-violet/25",
    washFrom: "from-neon-violet-soft",
  },
  blue: {
    // Blue never glows in the current copy — section enforces this —
    // but we keep the class wired so if the glow rule changes, this
    // still composes correctly.
    glowClass: "group-hover:shadow-glow-blue",
    accentText: "text-neon-blue",
    iconBg: "bg-neon-blue-soft",
    iconBorder: "border-neon-blue/25",
    washFrom: "from-neon-blue-soft",
  },
};

function ProductCard({
  product,
  icon: Icon,
  canGlow,
  minHeight,
}: {
  product: Product;
  icon: LucideIcon;
  canGlow: boolean;
  minHeight: string;
}) {
  const theme = ACCENT_THEMES[product.accent];
  const isExternal = /^https?:\/\//i.test(product.href);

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
        // Shape
        "rounded-2xl border border-border bg-card p-6 sm:p-8",
        // Grounding shadow
        "shadow-card",
        minHeight,
        // Motion — transform + shadow + border only, no layout shift.
        "transition-[transform,box-shadow,border-color,background-color] duration-[240ms] ease-out will-change-transform",
        // Hover — every card lifts; glow and border-brighten split by
        // the one-glow-at-a-time rule.
        "hover:-translate-y-0.5 hover:scale-[1.015] hover:border-foreground/15",
        canGlow ? theme.glowClass : "hover:shadow-card-hover",
        // Focus ring for keyboard users
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      )}
    >
      {/* Subtle tinted wash — only on non-glowing cards so the two
          halo-candidates stay the primary focal points. Decorative, so
          hidden from screen readers. */}
      {!canGlow ? (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 opacity-0 transition-opacity duration-[240ms] ease-out group-hover:opacity-100",
            "bg-gradient-to-b to-transparent",
            theme.washFrom
          )}
        />
      ) : null}

      {/* Top row — icon + tag */}
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden
          className={cn(
            "inline-flex size-11 items-center justify-center rounded-xl border",
            theme.iconBg,
            theme.iconBorder
          )}
        >
          <Icon className={cn("size-5", theme.accentText)} strokeWidth={1.75} />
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

      {/* Text stack — title and description */}
      <div className="flex flex-col gap-3">
        <h3
          className={cn(
            "font-display font-semibold text-foreground",
            "text-xl leading-tight tracking-tight sm:text-2xl"
          )}
        >
          {product.title}
        </h3>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          {product.description}
        </p>

        <span
          className={cn(
            "mt-2 inline-flex items-center gap-1.5 text-sm font-medium",
            theme.accentText,
            "opacity-80 transition-opacity duration-[240ms] ease-out group-hover:opacity-100"
          )}
        >
          {isExternal ? "Visit" : "Read more"}
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform duration-[240ms] ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </a>
  );
}
