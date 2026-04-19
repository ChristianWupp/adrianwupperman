# CONTEXT

## Project
Personal landing page for Adrian Wupperman.

## Audience
Primarily Twitter/X followers landing on a single page to quickly understand who Adrian is, the products he's building, and his story.

## Stack
- Next.js 15 (App Router)
- TypeScript (strict mode)
- Tailwind CSS v4 (new `@theme` CSS syntax — no `tailwind.config.ts`)
- shadcn/ui (dark-first, `components/ui/`)
- Framer Motion (for scroll reveals and microinteractions)
- bun (runtime + package manager)

## Visual Direction
Dark + neon + bento. Inspired by 21st.dev. Dark mode is the default — `<html class="dark">` is set directly on the root element in `app/layout.tsx`. The body background is a near-black token (`--background` via shadcn neutral palette in `.dark`).

## Roadmap
1. Hero section
2. Products bento grid
3. Story section (scroll reveal)
4. Footer
5. QA + polish pass

## Conventions
- `app/` — App Router routes, layout, and server-first pages
- `components/sections/` — page sections (Hero, Bento, Story, Footer). Each section is a named export and is composed from primitives
- `components/ui/` — shadcn primitives and small reusable UI atoms
- `lib/` — pure helpers (no React). `cn()` lives here
- `public/` — static assets
- Prefer server components. Add `"use client"` only where interaction or motion requires it
- Prefer composition over inheritance. Prefer simplicity over premature abstraction
- One atomic commit per logical change

## Commands
- `bun dev` — dev server (defaults to port 3000)
- `bun run build` — production build
- `bun lint` — ESLint
- `bunx tsc --noEmit` — type check
