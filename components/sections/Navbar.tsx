import Link from "next/link";
import type { SVGProps } from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Navbar — the floating glass pill.

   Mirrors the cryptoflow navbar pattern (p2-t1 design-notes §14):
     - Fixed, top-center, centered via flex on the page.
     - Glass pill surface (4-5% white fill, 20px backdrop blur, hairline).
     - Left: compact "aw" logo mark (inline SVG, currentColor so it
       inherits foreground and stays token-driven).
     - Middle (desktop ≥md): three anchor links to the home-page
       sections. `#writing` is forward-compatible — the section doesn't
       exist yet, so the anchor is a no-op that resolves once shipped.
     - Right: gradient-border CTA that opens x.com/adrianwupperman.
       Text collapses to icon-only below `sm` while keeping the 44×44
       touch target and an explicit aria-label.

   All tokens resolve from globals.css — zero hardcoded hex/rgb/oklch.

   Renders as a server component; no client boundary needed.
   ------------------------------------------------------------------ */

const X_PROFILE_URL = "https://x.com/adrianwupperman";

type IconProps = SVGProps<SVGSVGElement>;

// X glyph — same path as components/sections/Footer.tsx for consistency.
function XIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
    </svg>
  );
}

// Logo mark — two overlapping circles (riff on cryptoflow's logo lockup)
// rendering the initials "aw" as a minimal geometric pair. Uses
// currentColor so the mark inherits text-foreground.
function LogoMark(props: IconProps) {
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
      {/* Right ring ("w") — offset right, slightly smaller to read as
         a lockup rather than two equal circles. */}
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

type NavLink = {
  href: string;
  label: string;
};

const NAV_LINKS: NavLink[] = [
  { href: "#products", label: "Work" },
  { href: "#story", label: "Story" },
  // Forward-compatible: the writing section hasn't shipped. The anchor
  // resolves to a no-op today and will light up once #writing exists.
  { href: "#writing", label: "Writing" },
];

export function Navbar() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-6 pt-6"
    >
      <div
        className={cn(
          // Floating glass pill — utility from p2-t1.
          "glass-pill",
          // Layout: compact gap on mobile, generous on desktop.
          "flex items-center gap-4 px-4 py-2 md:gap-8 md:px-6 md:py-2.5"
        )}
      >
        {/* Left: logo mark. Wrapped in a Link to the home route so the
            brand is clickable chrome across `/` and `/styleguide`. */}
        <Link
          href="/"
          aria-label="Adrian Wupperman — home"
          className={cn(
            "inline-flex items-center justify-center rounded-full text-foreground",
            "transition-opacity duration-150 hover:opacity-80",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          )}
        >
          <LogoMark className="h-5 w-7" />
        </Link>

        {/* Middle: desktop-only section anchors. */}
        <ul
          role="list"
          className="hidden items-center gap-6 md:flex"
          aria-label="Sections"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={cn(
                  "rounded-sm text-sm font-medium text-muted-foreground transition-colors duration-150",
                  "hover:text-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: gradient-border CTA. Label collapses to icon-only on
            very small screens while preserving the 44×44 touch target.
            aria-label duplicates the visible/hidden text so screen
            readers always hear "Follow on X". */}
        <a
          href={X_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow on X"
          className={cn(
            "gradient-border",
            // Pill shape; min-h hits the 44px mobile touch target.
            "inline-flex min-h-11 items-center justify-center gap-2 rounded-full",
            // Compact padding when icon-only; restore horizontal padding
            // once the text label is visible (sm+).
            "px-3 sm:px-5",
            // Type — matches the styleguide CTA sample.
            "text-sm font-semibold text-foreground",
            // Motion: keep it subtle so the gradient ring reads as the
            // primary affordance. No scale (would clip the mask layer).
            "transition-opacity duration-150 ease-out hover:opacity-85",
            // Focus visibility.
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          )}
        >
          <XIcon className="size-4 sm:hidden" />
          <span className="hidden sm:inline">Follow on X</span>
        </a>
      </div>
    </nav>
  );
}
