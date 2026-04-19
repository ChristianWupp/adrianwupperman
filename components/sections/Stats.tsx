import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Stats — hairline-bordered number grid sitting directly under the
   Hero (p2-t4). Mirrors the cryptoflow pattern at
   app/cryptoflow/page.tsx §§"Data / Stats Grid": a max-width grid
   with single-line hairline dividers between cells, collapsing to a
   single column on mobile.

   Token discipline:
     - `border-border` is the 8% white hairline token (see globals.css
       `.dark { --border: oklch(1 0 0 / 0.08) }`). No zinc-* utilities.
     - Numbers use `text-foreground`, labels use `text-muted-foreground`.
     - `border-y border-border` on the outer section gives the top +
       bottom hairlines so the block reads as a plate between Hero and
       the products bento.

   Border recipe (no double borders):
     - Mobile (1-col): cells 1–3 get `border-b`; last cell has none.
     - md: drop the bottom border, add `border-r` to cells 1–3 so
       vertical hairlines sit between columns; last cell has none.

   Server component — no state, no motion.
   ------------------------------------------------------------------ */

type Stat = {
  number: string;
  label: string;
};

const STATS: Stat[] = [
  { number: "5+", label: "yrs shipping" },
  { number: "8", label: "products" },
  { number: "12k", label: "on X" },
  { number: "120+", label: "posts" },
];

export function Stats() {
  return (
    <section
      aria-labelledby="stats-heading"
      className="relative z-20 border-y border-border"
    >
      <h2 id="stats-heading" className="sr-only">
        By the numbers
      </h2>
      <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-4">
        {STATS.map((stat, i) => {
          const isLast = i === STATS.length - 1;
          return (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col gap-4 border-border p-10 md:p-12",
                !isLast && "border-b md:border-b-0 md:border-r"
              )}
            >
              <div className="text-5xl font-semibold tracking-tight text-foreground sm:text-[3.5rem]">
                {stat.number}
              </div>
              <div className="text-sm uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
