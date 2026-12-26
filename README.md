# Farid Firdaus — Portfolio Platform

Personal portfolio for Farid Firdaus, a Software Engineer and Application Security practitioner. Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS, with a tactile editorial design system.

## Highlights

- **Flagship case studies** for TemuTix, EGCloud, Baren, and Cretivite at `/work/[slug]`
- **Work archive** split into flagship case studies and a wider lab archive at `/work`
- **Engineering notes** on check-in idempotency, tenant isolation, and ticketing inventory at `/notes`
- **Experience & education** timeline with verified scope and stack at `/experience`
- **About** page with capabilities, skills, languages, and CV downloads at `/about`
- **Contact** page with email copy, verified profiles, FAQ, and a mailto draft form at `/contact`
- **Structured data** (`Person` JSON-LD, `TechArticle` for notes), canonical URLs, sitemap, robots, and dynamic Open Graph / Twitter images
- **Privacy-friendly analytics** via Vercel Analytics and Speed Insights with lightweight conversion events (CV downloads, email clicks, case study opens, outbound clicks)
- **Security headers** and `/.well-known/security.txt`

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 App Router |
| Language | TypeScript |
| UI | React 19, Tailwind CSS 3, Framer Motion 11, react-icons |
| Analytics | `@vercel/analytics`, `@vercel/speed-insights` |
| Content | Typed data modules in `data/` (`profile.ts`, `projects.ts`, `caseStudies.ts`, `notes.ts`) |
| Deployment | Vercel |

## Project structure

```text
app/
  page.tsx                 Homepage: hero, featured work, capabilities, experience preview, CTA
  work/                    Work & case studies index + /work/[slug]
  notes/                   Engineering notes index + /notes/[slug]
  experience/              Experience, education, languages, availability
  about/                   Bio, focus areas, skills, CV downloads
  contact/                 Contact hub and mailto draft form
  opengraph-image.tsx      Dynamic 1200x630 OG image
  twitter-image.tsx        Re-exports the OG image for Twitter cards
  manifest.ts              Web app manifest
  sitemap.ts, robots.ts    SEO routes using siteConfig.siteUrl
data/
  profile.ts               Profile, availability, education, experience, capabilities, skills
  projects.ts              Project catalog (flagships, pinned Cretivite, lab archive)
  caseStudies.ts           Long-form case study content
  notes.ts                 Engineering notes content
components/ (app/components)
  hero.tsx, featuredWork.tsx, capabilities.tsx, professionalFeature.tsx,
  workSection.tsx, contactHub.tsx, contactForm.tsx, navbar.tsx, footer.tsx,
  button.tsx, analytics.tsx
public/
  cv/                      English and Indonesian CV PDFs
  projects/                Optimized WebP project thumbnails
  .well-known/security.txt
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run check` | Typecheck, lint, and build in sequence |

## Configuration

- `NEXT_PUBLIC_SITE_URL` — public production origin. Defaults to `https://faridfirdaus.cv`.
- Analytics and Speed Insights only collect data when deployed on Vercel; they are no-ops locally.
- `/.well-known/security.txt` uses the hardcoded `faridfirdaus.cv` canonical URL. Update it if the domain changes.

## Deployment

Deployed on Vercel at https://faridfirdaus.cv.
