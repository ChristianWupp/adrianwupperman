import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { LogoMark } from "@/components/ui/LogoMark";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Footer — the quiet close (p2-t7 upgrade).

   Three vertical blocks separated by hairline rules, all inside a
   single <footer> at `max-w-5xl`:

     1. CTA banner (top)
        - Short eyebrow + short headline + single-sentence lede.
        - Big gradient-border "Follow on X" pill.
        - Centered, max-w-3xl mx-auto, py-16 sm:py-20.

     2. Contact row (middle)
        - Email link (Mail icon + address, `mailto:`) on the left.
        - Social icons on the right — X prominent (amber + halo),
          GitHub + LinkedIn neutral. Same SOCIALS pattern as v1 so
          the accent discipline (one glow per viewport) carries over.
        - Separated from the banner by `border-t border-border`.

     3. Identity row (bottom)
        - LogoMark + "Adrian Wupperman" on the left.
        - Year + copyright on the right.
        - Separated from the contact row by `border-t border-border`.

   Section-level `border-t border-border/60` separates the whole
   footer from Story (preserves the v1 pattern so upstream sections
   don't notice the redesign).

   Zero hardcoded hex — every color routes through a token.
   Server component: no motion required.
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
  /** The X link earns prominence — amber tint + glow. */
  prominent?: boolean;
};

// External social icons used on the contact row. Email is rendered
// separately on the left, so it's not part of this list.
const SOCIALS: Social[] = [
  {
    href: "https://x.com/adrianwupperman",
    label: "Follow on X",
    Icon: XIcon,
    prominent: true,
  },
  {
    href: "https://github.com/adrianwupperman",
    label: "GitHub profile",
    Icon: GithubIcon,
  },
  {
    href: "https://www.linkedin.com/in/adrianwupperman/",
    label: "LinkedIn profile",
    Icon: LinkedinIcon,
  },
];

const EMAIL_ADDRESS = "hello@adrianwupperman.com";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className={cn(
        "relative isolate w-full",
        // Matches the v1 framing so Story's closing rhythm feels unchanged.
        "border-t border-border/60"
      )}
    >
      <div className={cn("mx-auto max-w-5xl", "px-6 sm:px-10 lg:px-16")}>
        {/* ----------------------------------------------------------
            1. CTA banner — the loud moment. Gradient-border pill CTA
            sits centered in a max-w-3xl column so the whole block
            reads as one focal element, regardless of viewport width.
            ---------------------------------------------------------- */}
        <div
          className={cn(
            "mx-auto flex max-w-3xl flex-col items-center gap-6 text-center",
            "py-16 sm:py-20"
          )}
        >
          <span
            className={cn(
              "font-mono text-[0.7rem] tracking-wider text-neon-primary uppercase sm:text-xs"
            )}
          >
            Stay in touch
          </span>
          <h2
            className={cn(
              "font-display font-semibold text-balance text-foreground",
              "text-[clamp(1.75rem,4.5vw,2.75rem)] leading-tight tracking-tight"
            )}
          >
            Let&rsquo;s keep shipping in public.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Most of the build log lives on X. Follow along for the ships, the
            rewrites, and the occasional half-baked thought.
          </p>

          <a
            href="https://x.com/adrianwupperman"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow on X"
            className={cn(
              // Gradient-border pill — matches the styleguide hero-scale CTA.
              "gradient-border",
              "inline-flex items-center justify-center gap-2 rounded-full",
              // Generous padding so the pill reads as a standalone CTA, not
              // a form field. min-h-11 holds the 44px mobile touch target.
              "min-h-11 px-8 py-4",
              // Type — spec calls for `text-lg font-semibold`.
              "text-lg font-semibold text-foreground",
              // Motion: subtle opacity + scale on hover/focus.
              "transition-[transform,opacity] duration-150 ease-out",
              "hover:scale-[1.02] hover:opacity-90",
              "focus-visible:scale-[1.02] focus-visible:opacity-90",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            )}
          >
            <XIcon aria-hidden className="size-5" />
            <span>Follow on X</span>
          </a>
        </div>

        {/* ----------------------------------------------------------
            2. Contact row — email (left) + socials (right).
            Stacked on mobile (email first, then the social row),
            side-by-side from `sm` up with a visual balance between
            the two clusters.
            ---------------------------------------------------------- */}
        <div
          className={cn(
            "flex flex-col gap-6 py-8",
            "sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-10",
            "border-t border-border"
          )}
        >
          {/* Email — the second-most important CTA. Foreground text so
              it reads as a live link rather than muted chrome. */}
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            aria-label={`Email ${EMAIL_ADDRESS}`}
            className={cn(
              "group inline-flex items-center gap-3 self-start",
              // 44px hit area vertically; horizontal padding + gap absorbs
              // the rest. Rounded-sm so the focus ring looks tidy.
              "min-h-11 rounded-sm py-2",
              "text-sm text-muted-foreground sm:text-base",
              "transition-colors duration-150 ease-out hover:text-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            )}
          >
            <Mail
              aria-hidden
              className={cn(
                "size-4 shrink-0 text-muted-foreground",
                "transition-colors duration-150 ease-out group-hover:text-foreground"
              )}
            />
            <span className="truncate">{EMAIL_ADDRESS}</span>
          </a>

          {/* Social icons — X (prominent), GitHub, LinkedIn. The one
              sanctioned glow in this footer sits on the X button. */}
          <ul
            role="list"
            className="flex items-center gap-2 sm:gap-3"
            aria-label="Social links"
          >
            {SOCIALS.map(({ href, label, Icon, prominent }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={cn(
                    // 44x44 hit target.
                    "group inline-flex size-11 items-center justify-center rounded-full",
                    "border border-border bg-transparent",
                    "transition-[color,border-color,background-color,transform,box-shadow] duration-200 ease-out",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    prominent
                      ? cn(
                          // Prominent (X): signature amber, amber-soft fill,
                          // brighter border at rest, full amber on hover, and
                          // the one sanctioned glow for this footer.
                          "text-neon-primary border-neon-primary/30 bg-neon-primary-soft",
                          "hover:scale-[1.04] hover:border-neon-primary/60 hover:shadow-glow-primary",
                          "focus-visible:scale-[1.04] focus-visible:shadow-glow-primary"
                        )
                      : cn(
                          // Neutral: muted at rest; brighten + lift on hover.
                          "text-muted-foreground",
                          "hover:text-foreground hover:border-foreground/25 hover:bg-surface-elevated hover:scale-[1.04]",
                          "focus-visible:text-foreground focus-visible:border-foreground/25 focus-visible:bg-surface-elevated focus-visible:scale-[1.04]"
                        )
                  )}
                >
                  <Icon
                    aria-hidden
                    className={cn(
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

        {/* ----------------------------------------------------------
            3. Identity row — logo + name (left), year + copyright (right).
            Muted type, small rhythm — the quiet last word.
            ---------------------------------------------------------- */}
        <div
          className={cn(
            "flex flex-col gap-3 py-6",
            "sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-8",
            "border-t border-border"
          )}
        >
          <div className="flex items-center gap-2.5">
            <LogoMark
              aria-hidden
              className="h-5 w-7 shrink-0 text-foreground"
            />
            <span className="text-sm font-medium text-foreground">
              Adrian Wupperman
            </span>
          </div>

          <p className="text-xs text-muted-foreground">
            &copy; {year} Adrian Wupperman. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
