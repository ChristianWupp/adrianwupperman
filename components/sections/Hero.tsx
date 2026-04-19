import { LogoMark } from "@/components/ui/LogoMark";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Hero — the landing page opener (p2-t3 rework).

   Layout anatomy:
     - Section: full-viewport-height, overflow hidden so the blobs can
       extend past the edges without pushing the page.
     - BackgroundBlob: two large counter-drifting radial gradients
       (amber top-left, blue bottom-right). Transform-only animation,
       24s / 32s periods, prefers-reduced-motion freezes them in place.
     - Bottom fade: dark-to-transparent gradient so the blobs dissolve
       into the page background as the eye travels to the next section.
     - Content column (z-20): split-tone H1, short tagline, and the
       signature glass pill card with spinning amber→blue ring.

   Motion grammar:
     - H1 / tagline / pill enter via `animate-float-up` staggered at
       0.2s / 0.4s / 0.6s (CSS classes from globals.css).
     - Spinning ring uses `animate-spin-ring` (1.4s linear infinite).
     - All of the above respect `prefers-reduced-motion` via the rules
       already baked into globals.css §§keyframes.

   Renders as a server component — no interactivity, pure CSS animations.
   ------------------------------------------------------------------ */

/* Background blob stack. Two absolutely-positioned ellipses of the
   amber+blue gradient, each animated on a different period so the
   composition never repeats exactly. CSS variables drive the colors —
   zero hardcoded hex. */
function BackgroundBlob() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Amber blob — top-left. Large, soft, lower opacity so it reads as
          a wash rather than a shape. `will-change: transform` hints the
          compositor to keep this on its own GPU layer. */}
      <div
        className="animate-blob-drift absolute -top-[30%] -left-[20%] h-[90vmax] w-[90vmax] opacity-70 mix-blend-screen"
        style={{
          background:
            "radial-gradient(closest-side, var(--neon-primary-soft), transparent 70%)",
        }}
      />
      {/* Electric blue blob — bottom-right. Slightly smaller and running
          on a longer period / reverse rotation so the two layers rarely
          align. Blend mode "screen" so the blobs lighten the base layer
          instead of stacking into a muddy mix. */}
      <div
        className="animate-blob-drift-alt absolute -right-[25%] -bottom-[35%] h-[85vmax] w-[85vmax] opacity-65 mix-blend-screen"
        style={{
          background:
            "radial-gradient(closest-side, var(--neon-blue-soft), transparent 70%)",
        }}
      />
      {/* Tiny center accent — a smaller amber dot behind the pill to
          reinforce the CTA zone without committing the full halo glow. */}
      <div
        className="absolute top-1/2 left-1/2 h-[55vmin] w-[55vmin] -translate-x-1/2 -translate-y-1/2 opacity-40"
        style={{
          background:
            "radial-gradient(closest-side, var(--neon-primary-soft), transparent 75%)",
        }}
      />
    </div>
  );
}

/* Spinning ring SVG — mirrors the cryptoflow hero pattern.

   NOTE on hardcoded colors: SVG `<stop>` elements don't resolve CSS
   custom properties reliably across browsers (Safari in particular
   drops `stopColor="var(--neon-primary)"` to currentColor). The two
   literals below are the oklch conversions of `--neon-primary` (amber
   #F59E0B) and `--neon-blue` (electric blue #3B82F6) — if those tokens
   change in globals.css, update the stop values here in tandem. This is
   the documented exception to the "no hardcoded hex" rule for this
   project. Flagged in the p2-t3 commit message. */
function SpinRing() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-7 w-7 shrink-0"
    >
      <defs>
        <linearGradient
          id="hero-ring-gradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      {/* Muted base ring — the un-progressed track. `stroke="currentColor"`
          + the `text-muted` parent class keeps it token-driven. */}
      <circle
        cx="16"
        cy="16"
        r="12"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        className="text-muted"
      />
      {/* Foreground arc — the animated quarter of the ring. `animate-spin-ring`
          is the shared 1.4s linear infinite utility. */}
      <path
        d="M 16 4 A 12 12 0 0 1 28 16"
        stroke="url(#hero-ring-gradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        className="animate-spin-ring"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className={cn(
        // Full-height stage with room for the Navbar pill above.
        "relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden",
        // pt accounts for the fixed navbar (24px top + ~56px pill + breathing room).
        "px-6 pt-[140px] pb-24 sm:px-10 lg:px-16"
      )}
    >
      {/* Animated amber + blue gradient stage behind the content. */}
      <BackgroundBlob />

      {/* Bottom fade — the blobs dissolve into the page background so the
          Hero doesn't end with a hard seam against the next section. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-10 h-1/3 bg-gradient-to-t from-background to-transparent"
      />

      <div className="relative z-20 flex w-full flex-col items-center text-center">
        <h1
          id="hero-heading"
          className={cn(
            "animate-float-up font-display font-semibold text-balance",
            // Fluid type cap ~128px — matches cryptoflow scale at 1440+.
            "text-[clamp(2.75rem,10vw,8rem)]",
            "leading-[0.95] tracking-tighter"
          )}
        >
          {/* Split-tone — leading phrase muted, name in foreground. Reads
              as a statement ("builder of — Adrian Wupperman") instead of a
              naked label. Justified in the p2-t3 commit message. */}
          <span className="block text-muted-foreground">Builder of</span>
          <span className="block text-foreground">products in public</span>
        </h1>

        <p
          className={cn(
            "animate-float-up-delay-1 mt-6 max-w-xl text-balance text-muted-foreground",
            "text-base leading-relaxed sm:text-lg"
          )}
        >
          Shipping small, fast, and out loud.{" "}
          <span className="text-foreground">Mostly on X.</span>
        </p>

        {/* Signature pill card — glass surface + logo + label + spinning ring.
            mt-16 drops it below the text so it feels like a separate object,
            not a sibling paragraph. animate-float-up-delay-3 lands it after
            the text has finished rising. */}
        <div className="animate-float-up-delay-3 mt-16 flex justify-center">
          <div
            className={cn(
              "glass-card flex items-center gap-3 rounded-[20px] px-5 py-3 sm:gap-4 sm:px-6 sm:py-4"
            )}
          >
            <LogoMark className="h-6 w-9 shrink-0 text-foreground sm:h-7 sm:w-10" />
            <span
              className={cn(
                "text-sm font-medium whitespace-nowrap text-foreground",
                "sm:text-base"
              )}
            >
              Building products in public
            </span>
            <SpinRing />
          </div>
        </div>
      </div>
    </section>
  );
}
