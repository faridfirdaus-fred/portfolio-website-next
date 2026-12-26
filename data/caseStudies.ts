export interface CaseStudySection {
  title: string;
  body: string;
}

export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudy {
  slug: string;
  status: string;
  role: string;
  timeline: string;
  team?: string;
  summary: string;
  businessContext: string;
  problem: string[];
  constraints: string[];
  approach: CaseStudySection[];
  security: CaseStudySection[];
  results: CaseStudyStat[];
  resultsNote?: string;
  lessons: string[];
  stack: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "temutix-platform",
    status: "In development",
    role: "Software Engineer",
    timeline: "2026 – Present",
    summary:
      "A multi-tenant event ticketing platform that unifies online and on-the-spot sales over one inventory, with anti-scalping limits, server-validated QR check-in, and auditable settlement. I own the entire frontend/UI end to end and contribute to the backend domain and API.",
    businessContext:
      "Event organizers lose revenue and trust when tickets are oversold, hoarded for resale, checked in with manual lists, or reconciled in spreadsheets. TemuTix is designed so every ticket, payment, and gate decision is traceable. Product metrics will be reported after launch.",
    problem: [
      "Online and on-site sales often run on separate inventories, creating oversell risk during ticket drops and at the gate.",
      "Scalpers can bypass purchase limits unless limits are enforced across orders and channels against a verified identity.",
      "Manual check-in and spreadsheet reconciliation make fraud hard to detect and financial settlement hard to audit.",
    ],
    constraints: [
      "Pre-launch product: business metrics are not available yet, so this case study focuses on verifiable engineering decisions.",
      "Checkout must remain completable on mid-range Android devices over 4G during peak ticket drops.",
      "UI must never invent payment, quota, limit, or check-in status; the backend is the source of truth.",
    ],
    approach: [
      {
        title: "Frontend and UI owned end to end",
        body: "Designed and built the complete interface: public event discovery, ticket checkout, Tiket Saya, and TemuTix Studio organizer flows. The UI is mobile-first for mid-range Android over 4G and treats backend state as the source of truth.",
      },
      {
        title: "Server-authoritative UI states",
        body: "Payment, quota, purchase limit, and check-in states are never guessed client-side. Optimistic updates are deliberately excluded on money and access paths, and the UI surfaces specific rejection reasons such as sold out, limit reached, expired, or already used.",
      },
      {
        title: "One inventory, two channels",
        body: "Online and on-the-spot sales share a single inventory with Redis-backed reservation handling to prevent double-selling when traffic spikes.",
      },
      {
        title: "Identity-bound purchase limits",
        body: "NIK is collected per ticket holder and purchase limits are enforced across orders and channels, making bulk scalping harder without blocking legitimate group purchases.",
      },
      {
        title: "Server-side QR gate check-in",
        body: "Tickets issue QR codes that are validated on the server at the gate, so a tampered or reused client cannot claim a valid entry.",
      },
      {
        title: "Auditable financial workflow",
        body: "Affiliate commissions, refunds, and settlement records are modeled as ledgers rather than mutated totals, keeping each rupiah traceable.",
      },
    ],
    security: [
      {
        title: "Server owns state",
        body: "Backend decisions govern payment, quota, limit, and check-in status. Optimistic UI is deliberately banned on money and access paths.",
      },
      {
        title: "PII minimization",
        body: "NIK is masked by default across surfaces, unmasking is an explicit audited action, and affiliate views never expose customer PII.",
      },
      {
        title: "Defensive API surface",
        body: "Authentication, authorization, rate limiting, and typed API contracts are tested across 116 backend spec files and 1,139 test cases.",
      },
    ],
    results: [
      { value: "46", label: "Prisma domain models" },
      { value: "1,139", label: "Backend test cases" },
      { value: "116", label: "Backend spec files" },
      { value: "2", label: "Sales channels over one inventory" },
    ],
    resultsNote:
      "These are verified engineering metrics from the repository. Business results (tickets sold, oversell rate, gate throughput) will be added after launch.",
    lessons: [
      "Modeling money, quota, and check-in as server-owned state removes a whole class of race conditions and UI-trust bugs.",
      "Writing explicit rejection messages for sold-out, limit-reached, expired, and already-used tickets makes support and QA much faster.",
      "Pre-launch is the right time to build auditability and tests; retrofitting both after traffic arrives is expensive.",
    ],
    stack: [
      "Next.js 16",
      "NestJS 11",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Cloudflare Workers",
      "Prisma",
    ],
  },
  {
    slug: "egcloud-caas",
    status: "Pre-launch internship",
    role: "Software Engineering Intern (Frontend & Security Hardening)",
    timeline: "May 2026 – July 2026",
    team: "PT Exempli Gratia Indonesia",
    summary:
      "Frontend development and application security hardening for a Container-as-a-Service platform: a guided deployment flow, real-time logs, and multi-tenant access controls that keep tenants isolated before launch.",
    businessContext:
      "EGCloud is built to remove manual Docker Compose, port, and credential setup for developers. The business value is operational time saved and tenant trust protected. Because the platform had not launched during the internship, this case study reports engineering scope and test coverage rather than customer metrics.",
    problem: [
      "Manual Docker Compose configuration was error-prone: typos, port collisions, and credentials exposed in plain text during deployment.",
      "Multi-tenant workspaces needed authorization that could not be bypassed by changing IDs in the browser (IDOR risk).",
      "Background container builds had no clear visibility; polling status endpoints added server load and delayed feedback.",
    ],
    constraints: [
      "Pre-launch platform: no production customer traffic or business KPI to cite.",
      "Security boundaries had to be enforced on the backend while keeping the frontend a BFF client with no raw API tokens in the browser.",
      "Docker actions, logs, and workspace isolation had to work inside the existing Caddy, Next.js, NestJS, and Docker architecture.",
    ],
    approach: [
      {
        title: "Guided 3-step deployment wizard",
        body: "Users pick a template or Git source, allocate CPU and memory, and submit validated inputs. Built-in templates include WordPress and n8n, and sensitive values are masked on screen.",
      },
      {
        title: "BFF session architecture",
        body: "A Next.js Backend-for-Frontend stores the session in an encrypted HttpOnly JWE cookie and injects the backend bearer token server-side, so tokens never touch browser JavaScript.",
      },
      {
        title: "Backend-enforced RBAC and tenant isolation",
        body: "Owner, Admin, and Member permissions are verified on the backend. Cross-tenant object access returns 404 instead of leaking whether another workspace exists.",
      },
      {
        title: "Real-time logs with SSE",
        body: "Build and runtime logs stream through Server-Sent Events with automatic reconnect, replacing polling and adding restart, stop, and redeploy controls to the dashboard.",
      },
    ],
    security: [
      {
        title: "Token isolation",
        body: "The browser only holds an opaque session cookie. API credentials stay on the server and are never serialized into client state or localStorage.",
      },
      {
        title: "IDOR-resistant authorization",
        body: "Every workspace-scoped request is authorized server-side, with cross-tenant attempts answered as not found.",
      },
      {
        title: "Credential handling in UI",
        body: "Environment variables and API keys are masked in the deployment wizard, reducing shoulder-surfing and accidental exposure risk.",
      },
    ],
    results: [
      { value: "93", label: "Next.js App Router routes" },
      { value: "296", label: "Modular frontend components" },
      { value: "116", label: "Backend API endpoints" },
      { value: "26", label: "Prisma domain models" },
    ],
    resultsNote:
      "Platform-wide engineering metrics verified from the project documentation and repository. The product was pre-launch at the end of the internship.",
    lessons: [
      "Security controls are easier to verify when the browser never receives a raw backend token; the BFF pattern simplified reasoning about XSS impact.",
      "Returning 404 for cross-tenant access is a small decision with large effect on information leakage.",
      "Streaming logs over SSE improved operator feedback without adding polling load to the backend.",
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Zustand",
      "NestJS 11",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "Vitest",
    ],
  },
  {
    slug: "baren-platform",
    status: "Live",
    role: "Software Engineer",
    timeline: "2026",
    summary:
      "Official web platform and admin engine for the Baren game ecosystem, built with Next.js 16, Drizzle ORM, and Neon Serverless Postgres, and deployed on the Cloudflare Workers edge runtime.",
    businessContext:
      "The Baren ecosystem needed a public-facing platform and a management control panel that could ship without dedicated server operations. An edge-deployed architecture keeps infrastructure overhead low for an early-stage community product.",
    problem: [
      "The game ecosystem needed one official web presence plus an internal admin engine instead of scattered pages and manual updates.",
      "The project needed a database and deployment model that stayed simple to operate without managing a VPS.",
    ],
    constraints: [
      "Small, early-stage project: optimize for low operational overhead over horizontal complexity.",
      "Admin workflows must be protected while the public site remains fast and available on edge infrastructure.",
    ],
    approach: [
      {
        title: "Edge-first Next.js deployment",
        body: "The app runs on Cloudflare Workers, serving public pages and admin routes from the edge without a separately managed origin server.",
      },
      {
        title: "Typed data layer",
        body: "Drizzle ORM models the data against Neon Serverless Postgres, keeping schema changes explicit and type-safe from database to UI.",
      },
      {
        title: "Admin engine alongside public site",
        body: "Management controls live in the same Next.js codebase, sharing types and deployment with the public platform.",
      },
    ],
    security: [
      {
        title: "Separated admin surface",
        body: "Management routes are kept distinct from public content and require authenticated access.",
      },
      {
        title: "Managed infrastructure",
        body: "Serverless Postgres and edge deployment reduce the exposed server surface that would otherwise need patching and hardening.",
      },
    ],
    results: [
      { value: "Live", label: "Public platform deployed on Workers" },
      { value: "Edge", label: "Cloudflare runtime" },
      { value: "Typed", label: "Drizzle ORM + Neon Postgres" },
    ],
    resultsNote:
      "Live public project. No user or business metrics are published yet.",
    lessons: [
      "Edge deployment plus serverless Postgres is a strong default for small products where operational simplicity matters more than infrastructure control.",
      "Keeping admin and public surfaces in one typed codebase speeds up iteration for a small team.",
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "Drizzle ORM",
      "Neon Postgres",
      "Cloudflare Workers",
    ],
  },
  {
    slug: "cretivite",
    status: "Live early-stage SaaS",
    role: "Software Engineer (Frontend, Accessibility & Backend/Infra)",
    timeline: "2026 – Present",
    team: "4-person engineering team",
    summary:
      "Software Engineer on a live digital invitation SaaS. Built the digital guest book core and shipped accessible UI across dashboard, checkout, admin, and guest-facing flows.",
    businessContext:
      "Cretivite sells digital invitations and custom orders. The digital guest book is a paid feature gated behind completed, fully-paid custom orders, so its reliability directly affects a monetized product surface. The product is early-stage; business metrics are not published yet.",
    problem: [
      "Hosts needed more than an invitation page: they needed a guest list, personal links, RSVP and wishes, and event check-in reports that stay accurate on the day of the event.",
      "Guest book access had to stay locked until custom orders were completed and fully paid, without breaking legitimate host or admin access.",
      "Existing dashboard flows used native browser alert/confirm dialogs and had accessibility gaps on mobile, including inputs that triggered iOS zoom.",
    ],
    constraints: [
      "Shared 4-person codebase with clear ownership boundaries; API/data work and UI pages were split across engineers and reviewed by each other.",
      "Guest data is sensitive: tokens and phone numbers must not leak into report payloads or client logs.",
      "Check-in must be safe to repeat or undo on flaky venue connections; the first check-in timestamp must not be overwritten.",
    ],
    approach: [
      {
        title: "Guest book core: data to API",
        body: "Extended the existing Guest model with checkedInAt and checkedInPax via a PostgreSQL migration, extracted pax clamping into a tested helper, and added idempotent check-in and undo endpoints.",
      },
      {
        title: "Paid-access guard",
        body: "Centralized canUserAccessGuestbook checks across guest, live-RSVP, export, and check-in routes, tying the feature to completed and fully paid custom orders while preserving admin access.",
      },
      {
        title: "Attendance reporting and export",
        body: "CSV export now carries check-in status, Asia/Jakarta timestamp, and effective pax, falling back to RSVP pax and then 1 when needed.",
      },
      {
        title: "Accessible UI system",
        body: "Built reusable ConfirmDialog and Toast primitives with role dialog, aria-modal, Escape handling, and focus return, replaced 11 browser alert/confirm calls, and enforced 16px mobile inputs plus focus-visible rings.",
      },
      {
        title: "Release safety",
        body: "Hardened authentication and guest flows with slug-scoped RSVP updates, duplicate-wish prevention, 16-byte guest tokens, Traefik-aware rate limiting, and magic-byte upload validation with WebP compression.",
      },
    ],
    security: [
      {
        title: "Ownership and payment guards",
        body: "Check-in, export, and guest routes verify session, invitation ownership or admin role, soft-delete status, and paid guest-book access before touching data.",
      },
      {
        title: "No sensitive fields in client payloads",
        body: "Report and check-in UI receive only required fields; raw guest tokens, token hashes, and phone numbers are not sent.",
      },
      {
        title: "Safer guest identity flow",
        body: "New guest tokens use 16 random bytes with compatibility for old links; failed token lookups return neutral 404s to avoid leaking guest existence.",
      },
      {
        title: "Input and upload hardening",
        body: "Coupon and slug endpoints are rate-limited, uploads validate magic bytes, and images are resized and compressed to WebP up to 2000px.",
      },
    ],
    results: [
      { value: "Live", label: "Early-stage SaaS at cretivite.com" },
      { value: "11", label: "Browser alert/confirm calls replaced with accessible dialogs" },
      { value: "16px", label: "Minimum mobile input font size" },
      { value: "CI", label: "Lint, typecheck, and unit tests on every PR" },
    ],
    resultsNote:
      "Verified product and codebase facts. Business metrics (active invitations, guests, paid conversions) are not published yet.",
    lessons: [
      "Idempotent write endpoints and a clamped pax helper make venue check-in resilient without a dedicated QR hardware phase.",
      "Accessibility fixes multiply when applied at shared CSS and component level instead of per page.",
      "A small set of reusable access-control predicates prevents guards from drifting between API routes.",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "PostgreSQL",
      "Prisma",
      "GitHub Actions",
    ],
  },
];

export const caseStudiesBySlug = new Map(
  caseStudies.map((caseStudy) => [caseStudy.slug, caseStudy])
);

export const caseStudySlugs = new Set(caseStudies.map((caseStudy) => caseStudy.slug));
