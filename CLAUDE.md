# Farid Firdaus | Portofolio

Engineering-grade portfolio website showcasing Software Engineering and Application Security (AppSec) focus. Repository: `faridfirdaus-fred/portofolio`.

## Tech Stack & Architecture

- **Framework**: Next.js 16 (App Router) + React 19 (Node >= 20.9)
- **Styling**: Tailwind CSS v3 with custom paper/ink design tokens
- **Animations**: Framer Motion 11 + small CSS keyframes (snappy 150–350ms interactions)
- **Contact Form**: Client-side `mailto:` draft composer (no EmailJS or third-party form backend)
- **Icons**: `react-icons` (FontAwesome, SimpleIcons)

## Brand Identity & Design System

- **Primary / Ink**: `#171B1F` (graphite charcoal), elevated `#252B31`
- **Secondary / Canvas**: `#F4F3EF` (clean warm paper), cards `#FBFAF7`
- **Accent**: `#0E6B58` (deep pine) used sparingly for status/live indicators
- **Typography**:
  - Headings & Accents: `Outfit` (`var(--font-outfit)`)
  - Body & Code: `Roboto` (`var(--font-roboto)`)
- **Tactile Texture**: Subtle inline SVG fractal noise on `body::before` (opacity `0.05`, 0 runtime overhead)
- **Surface Style**: Flat paper cards with 1px hairline borders and one soft shadow; radius scale is `12px` cards / `8px` media / full pill for tags & filters
- **Buttons**: Flat primary/secondary fills, 150ms hover/active response (no skeuomorphic gradients)

## Design Principles

1. **Magnetic Buttons**: `Button` (`app/components/button.tsx`) applies a subtle pointer-tracking pull (max ~4px, pointer-fine mouse only). Must be disabled for `prefers-reduced-motion`, touch, and coarse pointers; release smoothly in ~150ms.
2. **Skeleton Handoff**: Every navigable route has a `loading.tsx` skeleton that mirrors the destination layout (header, grid/list rhythm) instead of a spinner or blank flash. Skeletons use `app/components/skeleton.tsx` primitives and keep the same container widths/padding to avoid layout shift.
3. **Origin-Aware Menu**: Overlays/drawers/menus animate from the element that opened them. The mobile drawer computes its `transform-origin` from the menu toggle button rect; reusable for future popovers.
4. **Broken Rhythm (No Card-Only Pages)**: Never stack consecutive sections as identical card grids. Alternate editorial rhythms: split feature + hairline rows (home featured work), border-separated columns (capabilities, skills), hairline archive/note lists, and only use elevated cards where they add grouping (forms, case-study detail blocks).
5. **Typography Discipline**: No middle-dot (`·`) metadata strings; separate metadata with layout (spacing, vertical hairline rules, line breaks, or commas). Small labels stay >= 11–12px, uppercase tracking only on true eyebrows, body copy >= 14px.
6. **Color Discipline**: One canvas, one elevated card surface, one recessed surface, one accent. No stacked gradients, no beveled inset shadows, no hardcoded beige hexes outside `globals.css`.

## Key Routes

- `/` (`app/page.tsx`): Hero, broken-rhythm featured work, capabilities columns, experience feature, CTA band.
- `/work` (`app/work/page.tsx`, `app/components/workSection.tsx`): Case-study cards + hairline archive list with category filters and "Show more" pagination (6 per page, resets on filter change).
- `/work/[slug]` (`app/work/[slug]/page.tsx`): Long-form case studies.
- `/notes` (`app/notes/page.tsx`) & `/notes/[slug]` (`app/notes/[slug]/page.tsx`): Engineering notes as an editorial list and article pages.
- `/experience` (`app/experience/page.tsx`): Experience timeline, selected work, education, languages, availability.
- `/about` (`app/about/page.tsx`): Bio, at-a-glance card, focus columns, skills grid, CV downloads.
- `/contact` (`app/contact/page.tsx`): Contact hub, profiles grid, mailto draft form, FAQ accordion.
- `/robots.txt` (`app/robots.ts`) & `/sitemap.xml` (`app/sitemap.ts`): SEO routes.

## Canonical Identity & Social Links

- **Email**: `faridfirdaus.mail@gmail.com`
- **GitHub**: `https://github.com/faridfirdaus-fred`
- **LinkedIn**: `https://www.linkedin.com/in/farid-firdaus/`
- **X (Twitter)**: `https://x.com/freddem4rco` (handle: `freddem4rco`)
- **Instagram**: `https://www.instagram.com/rid.fir` (Farid Firdaus)
- **Facebook**: `https://www.facebook.com/farid.forster.5` (Farid Fred)
- **Reddit**: `https://www.reddit.com/user/Miserable-Yard4496/`

## Development & Build Commands

```bash
npm run dev        # Start local development server on http://localhost:3000
npm run build      # Generate optimized production build
npm run start      # Run production build locally
npm run lint       # Run ESLint (flat config)
npm run typecheck  # Run TypeScript check
npm run check      # typecheck + lint + build
```

## Guidelines for Future Contributions

1. **Performance First**: Keep animations snappy (150ms–350ms). Never reintroduce sluggish 1s+ transition locks.
2. **Scroll Handlers**: Never use unthrottled `window.addEventListener('scroll')` with frequent `setState`. Use `requestAnimationFrame` throttling or Framer Motion's `useScroll`.
3. **Asset Optimization**: Never import raw multi-megabyte PNGs. Convert assets to WebP (&lt;100KB) and supply explicit `width`, `height`, and `sizes` to `next/image`.
4. **App Router Conventions**: Never use `next/head` in `app/`. Always export metadata objects or generate metadata dynamically. Route-level `loading.tsx` files handle skeleton handoff.
5. **Security & Cleanliness**: Maintain zero dead dependencies. Contact form must state plainly that it opens the user's mail client; don't claim a backend submission that doesn't exist.
6. **Avoid AI-Editorial Slop**: No middle-dot metadata strings, no decorative shield/icon pill badges in section headers, no stacked warm gradients or beveled button shadows. Use flat surfaces, 1px hairlines, one accent color, and a consistent radius scale.
7. **Motion Accessibility**: Respect `prefers-reduced-motion` for magnetic buttons, origin-aware menus, skeleton pulses, and all Framer Motion transitions.
