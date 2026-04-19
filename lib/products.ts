/* ------------------------------------------------------------------
   Products catalogue — the source of truth for the bento grid.

   Placeholders for now. The shape is stable so the section component
   can stay dumb: iterate, render, let the data carry the identity.

   Accent rules (enforced via the `accent` field):
     - `primary` (electric green) = the headline card. Keep to one
       per viewport so the signature glow still signals "this matters."
     - `violet`  = secondary focus tile.
     - `blue`    = informational / writing-leaning tile.
   The section component decides which cards carry a hover glow — only
   the two prominent cards (first `primary`, first `violet`) glow;
   `blue` and subsequent cards use the subtle border / wash treatment.
   This keeps the "one glow at a time" discipline from design-notes §9.
   ------------------------------------------------------------------ */

export type Product = {
  /** Stable key. Lowercase + kebab-case. */
  id: string;
  /** Short, confident noun phrase. Appears as the card heading. */
  title: string;
  /** One-sentence pitch. Muted-foreground body copy. */
  description: string;
  /** Destination. External links open in a new tab (see section logic). */
  href: string;
  /** Drives eyebrow colour and glow affinity. */
  accent: "primary" | "violet" | "blue";
  /** Optional span hint — the section decides how to map this to the grid. */
  span?: "lg" | "md" | "sm";
  /** Optional status pill (top-right corner). */
  tag?: string;
};

export const products: Product[] = [
  {
    id: "sidewinder",
    title: "Sidewinder",
    description:
      "A developer-tools SaaS for shipping observability pipelines without glue code. Stream, transform, replay — in one CLI.",
    href: "https://sidewinder.dev",
    accent: "primary",
    span: "lg",
    tag: "Live",
  },
  {
    id: "tinyagent",
    title: "TinyAgent",
    description:
      "An AI side-project exploring what a minimal, self-hosted coding agent looks like when you strip the scaffolding to the bone.",
    href: "https://github.com/adrianwupperman/tinyagent",
    accent: "violet",
    span: "md",
    tag: "In progress",
  },
  {
    id: "signal-weekly",
    title: "Signal Weekly",
    description:
      "A newsletter surfacing the five most technically interesting launches of the week. No hot takes, just primary sources.",
    href: "https://signalweekly.com",
    accent: "blue",
    span: "md",
    tag: "Live",
  },
  {
    id: "lattice",
    title: "Lattice",
    description:
      "An indie OSS tool for turning Postgres schemas into typed client SDKs in one command. No codegen dance, no sidecars.",
    href: "https://github.com/adrianwupperman/lattice",
    accent: "blue",
    span: "md",
  },
  {
    id: "shipcraft",
    title: "Shipcraft",
    description:
      "A short course on the craft of shipping in public — how to pick a wedge, cut scope, and turn release notes into a growth loop.",
    href: "/courses/shipcraft",
    accent: "violet",
    span: "sm",
    tag: "Idea",
  },
];
