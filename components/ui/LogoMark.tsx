import type { SVGProps } from "react";

/* ------------------------------------------------------------------
   LogoMark — the "aw" geometric lockup.

   Two overlapping stroked circles used across the site (Navbar pill,
   Hero pill card). Rendered with `currentColor` so callers can recolor
   the mark by setting `color` on the parent — keeps it token-driven and
   works inside glass surfaces that have mixed foreground alpha.

   Default size is controlled by the caller via Tailwind utilities
   (e.g. `className="h-5 w-7"` in Navbar, `h-7 w-10` in Hero).
   ------------------------------------------------------------------ */

type LogoMarkProps = SVGProps<SVGSVGElement>;

export function LogoMark(props: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {/* Left ring ("a") */}
      <circle cx="9" cy="10" r="7" stroke="currentColor" strokeWidth="1.75" />
      {/* Right ring ("w") — offset right, slightly dimmed so the pair
         reads as a lockup rather than two equal circles. */}
      <circle
        cx="19"
        cy="10"
        r="7"
        stroke="currentColor"
        strokeWidth="1.75"
        opacity="0.6"
      />
    </svg>
  );
}
