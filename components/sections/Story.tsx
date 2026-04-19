"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Story (p2-t6 rework) — narrative + scroll-driven tweet stack.

   Layout anatomy (12-col grid at lg, stacked at < lg):
     - Left column  (lg:col-span-7): the narrative.
         eyebrow ("Origin") → h2 → 3 paragraphs → 4-row timeline.
         Same cascaded in-view reveal as before, preserved so the story
         still "lands" when the section enters the viewport.
     - Right column (lg:col-span-5): a STICKY tweet stack, desktop-only.
         Hidden below `lg` so the narrative takes full width on tablet
         and mobile (cleaner than a cramped stacked visual). Each of the
         three tweet cards scroll-reveals in a cascade driven by
         `useScroll` on the section ref + three `useTransform` pairs.

   Motion grammar:
     - Narrative uses `useInView` + `whileInView` style variants (once),
       so it fires once when ~30% of the section enters the viewport —
       matches Hero's quieter reveal cadence.
     - Tweet stack uses `useScroll({ target: ref, offset: ["start end",
       "end start"] })` mapped to three staggered progress ranges:
         tweet 1: [0.00, 0.30] → opacity 0→1, y 40→0
         tweet 2: [0.18, 0.48] → opacity 0→1, y 40→0
         tweet 3: [0.36, 0.66] → opacity 0→1, y 40→0
       Ranges chosen so the cascade feels "read this, now this, now
       this" as the user scrolls through the section, not "all at once"
       and not "only the last one by the time you're done".
     - `useReducedMotion()` short-circuits everything:
         - narrative variants collapse to `visible` initial state;
         - tweet cards render at opacity 1, y 0, with no motion values
           wired up (tiny perf win, also the right semantic).

   Tokens only — zero hardcoded hex. Uses `glass-card`, `text-neon-primary`,
   `bg-gradient-amber-blue`, `border-border`, `text-muted-foreground`, etc.
   ------------------------------------------------------------------ */

// Shared ease curve with Hero/Products for consistent section-to-section
// motion when a user scrolls straight through the page.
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

// Timeline gets its own slightly snappier stagger so milestones cascade
// after the narrative lands (parent stagger gates when timeline starts,
// this one spaces the rows themselves).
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

type Tweet = {
  id: string;
  body: string;
  age: string;
};

const TWEETS: Tweet[] = [
  {
    id: "tweet-1",
    age: "3d",
    body: "The best feedback loop I've found: ship daily, write weekly, fix yesterday's mistakes publicly. Compounds faster than any roadmap.",
  },
  {
    id: "tweet-2",
    age: "1w",
    body: "Solo founders: your constraints are your moat. Stop adding features. Start removing decisions.",
  },
  {
    id: "tweet-3",
    age: "2w",
    body: "Three years ago I couldn't ship a thing. Now I ship something every day. The only change: I stopped trying to finish.",
  },
];

// Progress ranges for the three tweets. Each pair is [enterStart, enterEnd]
// on the section's scroll-through progress (0 when top-of-section meets
// bottom-of-viewport; 1 when bottom-of-section meets top-of-viewport).
// The 0.18 offset between entries keeps the cascade feeling like a read
// rather than a simultaneous wipe. Kept as plain number[] so Framer
// Motion's `InputRange` type accepts them without a cast.
const TWEET_RANGE_1: number[] = [0.0, 0.3];
const TWEET_RANGE_2: number[] = [0.18, 0.48];
const TWEET_RANGE_3: number[] = [0.36, 0.66];

export function Story() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const narrativeRef = useRef<HTMLDivElement | null>(null);

  // `once: true` — narrative reveal fires once when 30% of the column
  // is in view; feels right on tall screens and cheap on scroll perf.
  const narrativeInView = useInView(narrativeRef, {
    once: true,
    amount: 0.3,
  });

  // Scroll progress of the section. `start end` = section top meets
  // viewport bottom (entering); `end start` = section bottom meets
  // viewport top (leaving). Progress 0→1 across that traversal.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Build motion values for tweet opacity + y. We always run the hooks
  // (hooks must not be conditional), but when the user prefers reduced
  // motion we simply don't read these values — cards render at full
  // opacity with no transform.
  const tweet1Opacity = useTransform(scrollYProgress, TWEET_RANGE_1, [0, 1]);
  const tweet1Y = useTransform(scrollYProgress, TWEET_RANGE_1, [40, 0]);

  const tweet2Opacity = useTransform(scrollYProgress, TWEET_RANGE_2, [0, 1]);
  const tweet2Y = useTransform(scrollYProgress, TWEET_RANGE_2, [40, 0]);

  const tweet3Opacity = useTransform(scrollYProgress, TWEET_RANGE_3, [0, 1]);
  const tweet3Y = useTransform(scrollYProgress, TWEET_RANGE_3, [40, 0]);

  const tweetMotion: Array<{
    opacity: MotionValue<number>;
    y: MotionValue<number>;
  }> = [
    { opacity: tweet1Opacity, y: tweet1Y },
    { opacity: tweet2Opacity, y: tweet2Y },
    { opacity: tweet3Opacity, y: tweet3Y },
  ];

  // Narrative reveal is force-visible for reduced-motion users so the
  // cascade doesn't keep content at opacity 0 on a browser that skipped
  // the transform.
  const narrativeAnimate =
    prefersReducedMotion || narrativeInView ? "visible" : "hidden";
  const narrativeInitial = prefersReducedMotion ? "visible" : "hidden";

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-labelledby="story-heading"
      className={cn(
        "relative isolate w-full",
        // Generous vertical rhythm — this is the slow moment between
        // the loud Hero/Products and the Footer payoff.
        "px-6 py-32 sm:px-10 sm:py-40 lg:px-16"
      )}
    >
      <div
        className={cn(
          "mx-auto grid max-w-6xl grid-cols-1 gap-12",
          "lg:grid-cols-12 lg:gap-16"
        )}
      >
        {/* --- Narrative column (primary) --- */}
        <motion.div
          ref={narrativeRef}
          initial={narrativeInitial}
          animate={narrativeAnimate}
          variants={containerVariants}
          className={cn("flex flex-col gap-10 sm:gap-12", "lg:col-span-7")}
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
              // A touch smaller than Products h2 so this reads as quieter
              // narrative, not another section-header contest.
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
              I got into building the long way around. A decade of side
              projects, rewrites at 2am, and the quiet panic of launching
              something nobody clicked on. Twitter was the turning point —
              threads forced me to explain what I was actually doing, which
              forced me to actually do it. The work sharpened when the audience
              showed up.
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
              rebuilding my tooling, deepening the few products I believe in,
              and writing down what I&rsquo;m learning so other solo builders
              don&rsquo;t have to trip on the same rocks I did. If you&rsquo;re
              building your own thing, say hi. Most of my best work has started
              as a DM.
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
                    "font-mono text-sm tabular-nums text-neon-primary",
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

        {/* --- Tweet stack column (desktop only) ---
            Hidden below `lg` so mobile / tablet get the cleaner single-column
            narrative. Sticky starts 120px from the viewport top to clear the
            navbar pill. `self-start` makes sticky work inside the grid child
            (sticky needs a scroll container or a non-stretched item). */}
        <aside
          aria-label="Recent posts"
          className={cn(
            "hidden lg:col-span-5 lg:block",
            "lg:sticky lg:top-[120px] lg:self-start"
          )}
        >
          <div className="flex flex-col gap-4">
            {TWEETS.map((tweet, i) => (
              <TweetCard
                key={tweet.id}
                tweet={tweet}
                opacity={tweetMotion[i]?.opacity}
                y={tweetMotion[i]?.y}
                prefersReducedMotion={prefersReducedMotion ?? false}
              />
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   TweetCard — a single stylised tweet in the sticky stack.

   Renders an `@adrianwupperman` header row (gradient avatar + handle +
   relative timestamp) and the tweet body below. When the user doesn't
   prefer reduced motion, opacity + y are driven by the section-level
   scroll progress via motion values passed from the parent.

   Token discipline: `glass-card` + `bg-gradient-amber-blue` +
   `text-foreground` / `text-muted-foreground` / `text-neon-primary`.
   ------------------------------------------------------------------ */
function TweetCard({
  tweet,
  opacity,
  y,
  prefersReducedMotion,
}: {
  tweet: Tweet;
  opacity?: MotionValue<number>;
  y?: MotionValue<number>;
  prefersReducedMotion: boolean;
}) {
  // When reduced motion is preferred we render a plain div — no motion
  // value wiring, no transform. Guarantees the content is visible and
  // avoids running subscriptions for no visual benefit.
  if (prefersReducedMotion || !opacity || !y) {
    return (
      <article
        className={cn(
          "glass-card flex flex-col gap-3 rounded-2xl p-5",
          "will-change-auto"
        )}
      >
        <TweetHeader age={tweet.age} />
        <p className="text-sm leading-relaxed text-foreground/90 sm:text-[0.95rem]">
          {tweet.body}
        </p>
      </article>
    );
  }

  return (
    <motion.article
      style={{ opacity, y }}
      className={cn(
        "glass-card flex flex-col gap-3 rounded-2xl p-5",
        // Hint the compositor — opacity+transform only, no layout cost.
        "will-change-[opacity,transform]"
      )}
    >
      <TweetHeader age={tweet.age} />
      <p className="text-sm leading-relaxed text-foreground/90 sm:text-[0.95rem]">
        {tweet.body}
      </p>
    </motion.article>
  );
}

/* Header row — gradient avatar disc + handle + relative age.
   The avatar uses the signature amber→blue gradient inside a rounded
   disc with a hairline ring so it reads as a proper profile bubble
   without needing an image asset. */
function TweetHeader({ age }: { age: string }) {
  return (
    <header className="flex items-center gap-3">
      <span
        aria-hidden
        className={cn(
          "size-10 shrink-0 rounded-full",
          "bg-gradient-amber-blue",
          "ring-1 ring-inset ring-border"
        )}
      />
      <div className="flex min-w-0 items-baseline gap-1.5">
        <span className="truncate text-sm font-semibold text-foreground">
          @adrianwupperman
        </span>
        <span className="text-xs text-muted-foreground">· {age}</span>
      </div>
    </header>
  );
}
