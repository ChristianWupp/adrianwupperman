import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Footer — the quiet close.

   Design-notes §11 calls for a minimal, dark-grounded footer with a
   single-column logo/nav/social/copyright rhythm. This implementation
   collapses that to two clusters (identity + socials) that stack on
   mobile and sit side-by-side on desktop.

   Audience lives on X — so the X/Twitter link is the primary action of
   the whole footer. It gets:
     - the signature neon-primary color (the only icon so colored here),
     - a slightly larger icon (size-6 vs size-5 on the rest),
     - a hover neon halo via `shadow-glow-primary`.
   All other social icons stay neutral and only brighten / lift on
   hover, preserving the "one glow per viewport" rule from §7.

   No Framer Motion — the footer is static chrome; a mount is fine.
   ------------------------------------------------------------------ */

// Inline SVG icons for brands lucide-react v1.8 doesn't ship. All use
// `currentColor` so Tailwind `text-*` utilities tint them.
type IconProps = SVGProps<SVGSVGElement>;

function XIcon(props: IconProps) {
  // The X (formerly Twitter) glyph. Two strokes forming the wordmark.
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

function GithubIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.31.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.481C19.138 20.194 22 16.44 22 12.017 22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

function LinkedinIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5C.02 2.12 1.13 1 2.5 1s2.48 1.12 2.48 2.5ZM.24 8.25h4.52V22.5H.24V8.25Zm7.36 0h4.33v1.96h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.02 5.42 6.95v7.68h-4.52v-6.81c0-1.62-.03-3.72-2.27-3.72-2.27 0-2.62 1.77-2.62 3.6v6.93H7.6V8.25Z" />
    </svg>
  );
}

type Social = {
  href: string;
  label: string;
  /** Icon component. Icon size is controlled by `className`. */
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** mailto: never gets target/rel; external http(s) links always do. */
  external: boolean;
  /** The X/Twitter link earns prominence — neon color, larger icon, glow. */
  prominent?: boolean;
};

const SOCIALS: Social[] = [
  {
    href: "https://x.com/adrianwupperman",
    label: "Follow on X",
    Icon: XIcon,
    external: true,
    prominent: true,
  },
  {
    href: "https://github.com/adrianwupperman",
    label: "GitHub profile",
    Icon: GithubIcon,
    external: true,
  },
  {
    href: "mailto:hello@adrianwupperman.com",
    label: "Email",
    Icon: Mail,
    external: false,
  },
  {
    href: "https://www.linkedin.com/in/adrianwupperman/",
    label: "LinkedIn profile",
    Icon: LinkedinIcon,
    external: true,
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className={cn(
        "relative isolate w-full",
        // Breathing room above (Story closes quiet) + balanced below.
        "px-6 py-16 sm:px-10 sm:py-20 lg:px-16",
        // Very faint hairline to separate from Story — 60% of the 8%
        // white border token keeps it nearly invisible.
        "border-t border-border/60"
      )}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-10 sm:gap-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          {/* Identity cluster — name + tagline. */}
          <div className="flex flex-col gap-1">
            <span
              className={cn(
                "font-display text-base font-semibold tracking-tight text-foreground",
                "sm:text-lg"
              )}
            >
              Adrian Wupperman
            </span>
            <span className="text-sm text-muted-foreground">
              Building in public.
            </span>
          </div>

          {/* Social cluster — icon-only links. */}
          <ul
            role="list"
            className="flex items-center gap-2 sm:gap-3"
            aria-label="Social links"
          >
            {SOCIALS.map(({ href, label, Icon, external, prominent }) => (
              <li key={href}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : null)}
                  className={cn(
                    // 44x44 hit target — internal padding sizes the icon to
                    // ~20-24px depending on prominence.
                    "group inline-flex size-11 items-center justify-center rounded-full",
                    "border border-border bg-transparent",
                    // Motion: border + color + scale + shadow only; no layout shift.
                    "transition-[color,border-color,background-color,transform,box-shadow] duration-200 ease-out",
                    // Focus ring — token-driven, matches every other a11y ring on the site.
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    prominent
                      ? cn(
                          // Prominent (X/Twitter): the signature neon, stronger
                          // border tint at rest, full neon on hover, and the
                          // one sanctioned glow in this footer.
                          "text-neon-primary border-neon-primary/30 bg-neon-primary-soft",
                          "hover:scale-[1.04] hover:border-neon-primary/60 hover:shadow-glow-primary"
                        )
                      : cn(
                          // Neutral: muted at rest; brighten border + text and
                          // lift slightly on hover. No glow.
                          "text-muted-foreground",
                          "hover:text-foreground hover:border-foreground/25 hover:bg-surface-elevated hover:scale-[1.04]"
                        )
                  )}
                >
                  <Icon
                    aria-hidden
                    className={cn(
                      "transition-transform duration-200 ease-out",
                      // Prominent icon is 24px; others 20px. Keeps hit target
                      // identical while the visual weight differs.
                      prominent ? "size-6" : "size-5"
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-muted-foreground">
          &copy; {year} Adrian Wupperman. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
