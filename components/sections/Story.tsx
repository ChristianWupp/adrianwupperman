"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Story — the quieter, narrative counterweight to the Hero + Bento.

   Content anatomy (stacked, single column, comfortable measure):
     - Eyebrow    : tiny neon-green label ("Origin"). Same connective
                    tissue treatment used by Hero and ProductsBento.
     - Heading    : one punchy line, display font, tight tracking.
     - Body       : 2–3 short paragraphs in a first-person voice, held
                    at a `max-w-2xl` measure (~60ch) for readable lines.
     - Timeline   : 4 milestone rows (year + short caption). Year is
                    accented with neon-violet — the only other neon in
                    the section, used sparingly.

   Motion grammar (design-notes §9, reveal variant):
     - `useInView` with `once: true` + `amount: 0.3` so the cascade
       fires when roughly a third of the block has entered the viewport.
     - Each child uses the same `opacity 0 → 1, y: 24 → 0` transform
       with a 500ms ease-out curve.
     - `staggerChildren: 0.1` gives ~100ms between blocks, landing the
       eyebrow → heading → paragraphs → timeline cascade inside ~1s.
     - `prefers-reduced-motion`: initial state is `visible`, transitions
       stripped via the ease curve + duration 0 fallback.
   ------------------------------------------------------------------ */

// ease-out curve matches the one used by Hero so section-to-section
// motion feels consistent on a full-page scroll.
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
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

// Timeline uses its own stagger so milestones cascade *inside* the
// parent cascade — eyebrow/heading/paragraphs land first, then the
// timeline rolls in row by row. 80ms apart keeps it snappy.
const timelineContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

type Milestone = { year: string; caption: string };

const MILESTONES: Milestone[] = [
  { year: "2019", caption: "Wrote my first line of production code." },
  {
    year: "2021",
    caption: "Shipped my first SaaS — learned what 'finished' means.",
  },
  {
    year: "2023",
    caption: "Joined X full-time. Building in public became the default.",
  },
  {
    year: "2025",
    caption: "Started shipping something small every single day.",
  },
];

export function Story() {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  // `once: true` — reveal fires a single time per page load. `amount: 0.3`
  // means the section triggers once ~30% of it is in the viewport, which
  // feels better on tall screens than a fixed pixel margin.
  const inView = useInView(ref, { once: true, amount: 0.3 });

  // Reduced-motion users skip every transform: we force `visible` from
  // the start so content is painted instantly with no y/opacity tween.
  const animate = prefersReducedMotion || inView ? "visible" : "hidden";
  const initial = prefersReducedMotion ? "visible" : "hidden";

  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className={cn(
        "relative isolate w-full",
        // Generous vertical breathing room — this is the slow moment
        // between the loud Hero and the brighter Bento.
        "px-6 py-32 sm:px-10 sm:py-40 lg:px-16"
      )}
    >
      <motion.div
        ref={ref}
        initial={initial}
        animate={animate}
        variants={containerVariants}
        className="mx-auto flex max-w-2xl flex-col gap-10 sm:gap-12"
      >
        <motion.span
          variants={riseVariants}
          className="font-mono text-[0.7rem] tracking-wider text-neon-primary uppercase sm:text-xs"
        >
          Origin
        </motion.span>

        <motion.h2
          id="story-heading"
          variants={riseVariants}
          className={cn(
            "font-display font-semibold text-balance text-foreground",
            // A touch smaller than the Products h2 so this reads as
            // quieter narrative, not another section header contest.
            "text-[clamp(1.875rem,4.5vw,3rem)]",
            "leading-tight tracking-tight"
          )}
        >
          From Twitter threads to products that ship.
        </motion.h2>

        <div className="flex flex-col gap-6 text-muted-foreground sm:gap-8">
          <motion.p
            variants={riseVariants}
            className="text-base leading-relaxed sm:text-lg"
          >
            I got into building the long way around. A decade of side projects,
            rewrites at 2am, and the quiet panic of launching something nobody
            clicked on. Twitter was the turning point — threads forced me to
            explain what I was actually doing, which forced me to actually do
            it. The work sharpened when the audience showed up.
          </motion.p>

          <motion.p
            variants={riseVariants}
            className="text-base leading-relaxed sm:text-lg"
          >
            These days I&rsquo;m focused on a small, opinionated stack of
            products — the kind I wanted to exist when I was trying to ship my
            first SaaS and had no one to copy. I write weekly, ship daily, and
            try to keep the feedback loop shorter than the doubt loop. Most of
            it lives on X in public, even the ugly parts.
          </motion.p>

          <motion.p
            variants={riseVariants}
            className="text-base leading-relaxed sm:text-lg"
          >
            What&rsquo;s next is more of the same, just louder. I&rsquo;m
            rebuilding my tooling, deepening the few products I believe in, and
            writing down what I&rsquo;m learning so other solo builders
            don&rsquo;t have to trip on the same rocks I did. If you&rsquo;re
            building your own thing, say hi. Most of my best work has started as
            a DM.
          </motion.p>
        </div>

        <motion.ol
          variants={timelineContainerVariants}
          className={cn(
            "mt-2 flex flex-col gap-4 border-t border-border pt-10",
            "sm:mt-4 sm:gap-5 sm:pt-12"
          )}
        >
          {MILESTONES.map((milestone) => (
            <motion.li
              key={milestone.year}
              variants={riseVariants}
              className="flex items-baseline gap-5 sm:gap-6"
            >
              <span
                className={cn(
                  "font-mono text-sm tabular-nums text-neon-violet",
                  "min-w-[3.5rem] sm:text-base"
                )}
              >
                {milestone.year}
              </span>
              <span className="flex-1 text-sm leading-relaxed text-foreground/90 sm:text-base">
                {milestone.caption}
              </span>
            </motion.li>
          ))}
        </motion.ol>
      </motion.div>
    </section>
  );
}
