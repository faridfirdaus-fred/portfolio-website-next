// Single source of truth for profile facts, navigation, socials, and experience.
// TODO(Farid): replace placeholder facts marked with TODO once confirmed.

export const siteConfig = {
  name: "Farid Firdaus",
  role: "Software Engineer & Application Security",
  email: "faridfirdaus.mail@gmail.com",
  // Public production domain for this portfolio.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://faridfirdaus.cv",
  location: "Ciamis, West Java, Indonesia (UTC+7)",
  availability: {
    roles: "Open to full-time & contract roles",
    workMode: "Remote (UTC+7), hybrid or on-site in Indonesia",
    focus: "Frontend & fullstack engineering, backend systems, and AppSec",
    // TODO(Farid): add start date / notice period once confirmed.
  },
  cv: {
    en: "/cv/farid_firdaus_cv_english.pdf",
    id: "/cv/farid_firdaus_cv_indonesia.pdf",
  },
  socials: {
    github: "https://github.com/faridfirdaus-fred",
    linkedin: "https://www.linkedin.com/in/farid-firdaus/",
    x: "https://x.com/freddem4rco",
    instagram: "https://www.instagram.com/rid.fir/",
    threads: "https://www.threads.com/@rid.fir",
  },
} as const;

export const heroStats = [
  { value: "16", label: "Projects shipped" },
  { value: "3", label: "Product teams" },
  { value: "3.75", label: "Informatics GPA" },
] as const;

export const education = [
  {
    institution: "Universitas Siliwangi",
    degree: "Bachelor of Informatics (S1 Informatika)",
    detail: "Semester 7, current GPA 3.75 / 4.00",
    period: "Expected graduation 2027",
  },
] as const;

export const capabilities = [
  {
    title: "Product UI & Fullstack Systems",
    description:
      "Responsive, accessible interfaces backed by production APIs, clear tenancy boundaries, transactional integrity, and audit-friendly reporting.",
    proof: "TemuTix frontend/UI, Cretivite guest book, EGCloud",
  },
  {
    title: "Security & AppSec",
    description:
      "Tokenized access, ownership checks, rate limiting, upload validation, RBAC, and OWASP-minded hardening baked into delivery.",
    proof: "Paid-access guards, token links, rate limits",
  },
  {
    title: "Cloud, Edge & Delivery",
    description:
      "Edge and serverless deployments, database migrations, CI gates, and performance budgets that keep releases predictable.",
    proof: "Cloudflare Workers, Neon, Prisma, GitHub Actions",
  },
] as const;

export const experience = [
  {
    role: "Software Engineer",
    company: "Cretivite",
    companyUrl: "https://cretivite.com",
    period: "2026 – Present",
    mode: "Remote, Indonesia",
    summary:
      "Early-stage digital invitation SaaS for hosts and event guests. Working across frontend, accessibility, QA, and backend/infrastructure on a 4-person engineering team.",
    highlights: [
      "Built the digital guest book core: guest management, CSV import/export, tokenized personal guest links, RSVP dedupe, idempotent check-in API with pax limits, and paid-access guards.",
      "Shipped accessible UI across dashboard, checkout, admin, and branded 404 pages, including reusable ConfirmDialog/Toast components and mobile-safe 16px form inputs.",
      "Hardened backend and delivery: pooled Prisma client, PostgreSQL baseline migration, rate limiting, magic-byte upload validation with WebP compression, and a CI gate running lint, typecheck, and unit tests.",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS 4",
      "GitHub Actions",
    ],
  },
  {
    role: "Software Engineer",
    company: "TemuTix",
    companyUrl: "https://temutix.web.id",
    period: "2026 – Present",
    mode: "Indonesia",
    summary:
      "In-development multi-tenant event ticketing platform uniting online and on-the-spot sales over one shared inventory. I own the entire frontend/UI end to end and contribute to backend domain, API, and check-in work.",
    highlights: [
      "Own the full frontend/UI end-to-end: public event discovery, ticket checkout, Tiket Saya buyer wallet, and TemuTix Studio organizer flows, built mobile-first for mid-range Android over 4G.",
      "Implement server-authoritative UI states for payment, quota, purchase limits, and QR check-in with explicit rejection reasons (sold out, limit reached, expired, already used) and no optimistic updates on money or access paths.",
      "Backend contributions span 46 Prisma domain models, Redis-backed single-inventory reservations, NIK-bound purchase limits across channels, and ledger-based affiliate, refund, and settlement tracking, covered by 1,139 test cases across 116 spec files.",
    ],
    stack: [
      "Next.js 16",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Cloudflare Workers",
      "Prisma",
    ],
  },
  {
    role: "Software Engineering Intern (Frontend & Security Hardening)",
    company: "PT Exempli Gratia Indonesia (EGCloud)",
    companyUrl: "https://egcloud.id",
    period: "May 2026 – July 2026",
    mode: "Indonesia",
    summary:
      "Pre-launch Container-as-a-Service platform that lets developers deploy Docker containers, databases, and HTTPS domains through a web interface.",
    highlights: [
      "Built the Next.js App Router frontend across 93 routes and 296 modular components, including the 3-step deployment wizard, user dashboard, and admin console.",
      "Hardened multi-tenant access with a BFF session layer (HttpOnly JWE cookie), backend-enforced RBAC, and cross-tenant 404 isolation to close IDOR exposure.",
      "Replaced polling with Server-Sent Events for live build/runtime logs and added one-click restart, stop, and redeploy controls.",
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Zustand",
      "SSE",
      "Vitest",
      "Docker",
    ],
  },
] as const;

export const skillGroups = [
  {
    label: "Frontend & UI",
    items: [
      "Next.js App Router",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Responsive UI",
      "Accessibility (WCAG)",
    ],
  },
  {
    label: "Backend & Data",
    items: [
      "TypeScript",
      "Node.js",
      "Next.js App Router",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Drizzle ORM",
    ],
  },
  {
    label: "Security & AppSec",
    items: [
      "OWASP Top 10",
      "Threat modeling",
      "Access control & RBAC",
      "Tokenized links",
      "Rate limiting",
      "Input & upload validation",
      "Cryptography lab",
    ],
  },
  {
    label: "Cloud & Delivery",
    items: [
      "Cloudflare Workers",
      "Neon Serverless Postgres",
      "Docker",
      "GitHub Actions CI",
      "Linux servers",
      "Performance budgets",
    ],
  },
  {
    label: "Systems & Low-Level",
    items: [
      "Rust",
      "C",
      "GTK4 / Libadwaita",
      "systemd daemons",
      "Linux kernel modules",
      "Hardware interfaces",
    ],
  },
] as const;

export const languages = [
  { name: "Indonesian", level: "Native" },
  { name: "English", level: "Professional working proficiency" },
] as const;
