"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Hero section for the landing page.

   Content anatomy:
     - Eyebrow    : tiny neon-green label establishing visual connective
                    tissue with the rest of the page.
     - Name       : the display headline. Scales fluidly via `clamp()` so
                    the type reads confidently from 375px → 1440px.
     - Tagline    : one-line pitch. Secondary hierarchy, muted.
     - CTA row    : primary anchor to X (external, noopener+noreferrer)
                    paired with a subtle secondary link to `#story`.

   Motion grammar (from design-notes.md):
     - Entrance: fade + rise + blur-to-sharp on the name.
     - Staggered children, 80ms apart.
     - Easing: ease-out for entrances; short spring for the CTA.
     - prefers-reduced-motion: everything snaps in instantly.
   ------------------------------------------------------------------ */

const X_PROFILE_URL = "https://x.com/adrianwupperman";

// Ease curve picked to match the `ease-out` grammar in design-notes §9.
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const riseVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

// Name gets its own variant so we can layer blur → sharp on top of the
// shared rise/fade. Duration is a touch longer to let the blur breathe.
const nameVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

// CTA row gets a tiny spring on the primary button so it feels alive.
const ctaVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 26, mass: 0.9 },
  },
};

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  // When reduced motion is requested we skip every transform/filter by
  // jumping straight to the visible state and stripping transitions.
  const initial = prefersReducedMotion ? "visible" : "hidden";
  const animate = "visible";

  return (
    <section
      aria-labelledby="hero-heading"
      className={cn(
        "relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden",
        "bg-neon-wash px-6 py-24 sm:px-10 lg:px-16"
      )}
    >
      {/* Faint lattice behind content — keeps the hero quiet but textured. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-grid-faint opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent_80%)]"
      />

      <motion.div
        initial={initial}
        animate={animate}
        variants={containerVariants}
        className="relative z-10 flex max-w-4xl flex-col items-center gap-6 text-center sm:gap-8"
      >
        <motion.span
          variants={riseVariants}
          className="font-mono text-[0.7rem] tracking-wider text-neon-primary uppercase sm:text-xs"
        >
          Personal site
        </motion.span>

        <motion.h1
          id="hero-heading"
          variants={nameVariants}
          className={cn(
            "font-display font-semibold text-balance text-foreground",
            // Fluid type: 40px at 375 → ~128px at 1440+.
            "text-[clamp(2.75rem,10vw,8rem)]",
            "leading-[0.95] tracking-tighter"
          )}
        >
          Adrian Wupperman
        </motion.h1>

        <motion.p
          variants={riseVariants}
          className={cn(
            "max-w-xl text-balance text-muted-foreground",
            "text-base leading-relaxed sm:text-lg"
          )}
        >
          Building products, shipping in public.{" "}
          <span className="text-foreground">Mostly on X.</span>
        </motion.p>

        <motion.div
          variants={ctaVariants}
          className="mt-2 flex w-full flex-col items-center gap-4 sm:mt-4 sm:w-auto sm:flex-row sm:gap-6"
        >
          <a
            href={X_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              // Shape + size — 44px min-height satisfies the a11y floor.
              "group inline-flex h-12 w-full min-w-[11rem] items-center justify-center gap-2 rounded-full px-6 sm:w-auto",
              // Color: the signature neon fill + dark green-tinted ink.
              "bg-primary text-primary-foreground",
              // Type
              "text-sm font-semibold tracking-tight sm:text-base",
              // Motion: CTA hover scale per design-notes §9.
              "transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98]",
              // Glow: primary halo; one-glow-per-viewport rule still holds.
              "shadow-glow-primary",
              // Focus visibility
              "focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            )}
          >
            Follow on X
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <a
            href="#story"
            className={cn(
              // h-11 (44px) satisfies the 44x44 touch-target a11y floor.
              "inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-3 text-sm text-muted-foreground",
              "transition-colors duration-150 ease-out hover:text-foreground",
              "focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            )}
          >
            Read my story
            <span aria-hidden className="text-neon-primary">
              →
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
