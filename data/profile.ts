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
    workMode: "Remote (UTC+7) · hybrid or on-site in Indonesia",
    focus: "Backend engineering, fullstack systems, and AppSec",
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
  },
} as const;

export const heroStats = [
  { value: "16", label: "Shipped projects" },
  { value: "93", label: "Routes shipped at EGCloud" },
  { value: "3.75", label: "GPA · Informatics" },
] as const;

export const education = [
  {
    institution: "Universitas Siliwangi",
    degree: "Bachelor of Informatics (S1 Informatika)",
    detail: "Semester 7 · Current GPA 3.75 / 4.00",
    period: "Expected graduation 2027",
  },
] as const;

export const capabilities = [
  {
    title: "Backend & Multi-Tenant Systems",
    description:
      "Production APIs, data models, and workflows with clear tenancy boundaries, transactional integrity, and audit-friendly reporting.",
    proof: "TemuTix · EGCloud · Cretivite guest book",
  },
  {
    title: "Security & AppSec",
    description:
      "Tokenized access, ownership checks, rate limiting, upload validation, RBAC, and OWASP-minded hardening baked into delivery.",
    proof: "Paid-access guards · Token links · Rate limits",
  },
  {
    title: "Cloud, Edge & Delivery",
    description:
      "Edge and serverless deployments, database migrations, CI gates, and performance budgets that keep releases predictable.",
    proof: "Cloudflare Workers · Neon · Prisma · GitHub Actions",
  },
] as const;

export const experience = [
  {
    role: "Software Engineer",
    company: "Cretivite",
    companyUrl: "https://cretivite.com",
    period: "2026 – Present",
    mode: "Remote · Indonesia",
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
