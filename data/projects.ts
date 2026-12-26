export type ProjectCategory =
  | "all"
  | "appsec"
  | "systems"
  | "fullstack"
  | "software-engineering";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  badge: string;
  description: string;
  tags: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  isPrivate?: boolean;
  // Case-study metadata for flagship / pinned cards
  featured?: boolean;
  pinned?: boolean;
  role?: string;
  timeline?: string; // TODO(Farid): fill verified dates per project
  problem?: string;
  highlights?: string[];
  caseStudySlug?: string;
}

export const projects: Project[] = [
  {
    id: "egcloud-caas",
    title: "EGCloud Container-as-a-Service (CaaS) Platform",
    category: "fullstack",
    badge: "Enterprise Cloud & CaaS",
    description:
      "Frontend and security hardening for the pre-launch EGCloud Container-as-a-Service platform (PT Exempli Gratia Indonesia). Built 93 App Router routes and 296 modular components for the deployment wizard, user dashboard, and admin console, plus BFF session hardening, RBAC, and tenant isolation.",
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS", "Radix UI", "BFF Security", "RBAC", "SSE"],
    image: "/projects/egcloud-caas.webp",
    isPrivate: true,
    featured: true,
    caseStudySlug: "egcloud-caas",
    role: "Software Engineering Intern, Frontend & AppSec",
    timeline: "May 2026 – July 2026",
    problem:
      "Cloud teams need self-service container deployment, live logs, and secure multi-tenant access without exposing tokens or other tenants' workspaces.",
    highlights: [
      "93 App Router routes and 296 modular components",
      "BFF HttpOnly JWE session, backend-enforced RBAC, IDOR-safe tenant isolation",
      "SSE live logs, 3-step deploy wizard, user dashboard & admin console",
    ],
  },
  {
    id: "temutix-platform",
    title: "TemuTix Multi-Tenant Event Ticketing Platform",
    category: "fullstack",
    badge: "Multi-Tenant Ticketing & SaaS",
    description:
      "In-development multi-tenant event ticketing platform uniting online and on-the-spot sales over one shared inventory. I own the entire frontend/UI end-to-end — mobile-first event discovery, checkout, Tiket Saya, and TemuTix Studio — while contributing to backend domain models, Redis reservations, NIK-bound purchase limits, server-side QR check-in, affiliate ledgers, and auditable settlements.",
    tags: ["Next.js 16", "NestJS", "PostgreSQL", "Redis", "Cloudflare Workers", "Multi-Tenant"],
    image: "/projects/temutix-platform.webp",
    liveUrl: "https://temutix.web.id",
    isPrivate: true,
    featured: true,
    caseStudySlug: "temutix-platform",
    role: "Software Engineer",
    timeline: "2026 – Present",
    problem:
      "Event organizers lose revenue to ticket scalping, overselling, and manual reconciliation across online and gate sales.",
    highlights: [
      "Full frontend/UI ownership end-to-end: event discovery, checkout, Tiket Saya, and TemuTix Studio",
      "NIK-bound anti-scalping limits over one online + gate inventory",
      "Server-side QR check-in, affiliate ledger & auditable settlements",
      "46 Prisma domain models backed by 1,139 backend test cases",
    ],
  },
  {
    id: "baren-platform",
    title: "Baren Official Game Platform & Admin Engine",
    category: "fullstack",
    badge: "Serverless Cloud Architecture",
    description:
      "Official web platform and management control panel for the Baren game ecosystem. Engineered with Next.js 16, Drizzle ORM, and Neon Serverless Postgres, deployed on Cloudflare Workers edge runtime.",
    tags: ["Next.js", "Drizzle ORM", "Neon Postgres", "Cloudflare Workers", "TypeScript"],
    image: "/projects/baren-platform.webp",
    githubUrl: "https://github.com/faridfirdaus-fred/baren",
    liveUrl: "https://baren.fdiraf77.workers.dev",
    isPrivate: false,
    featured: true,
    caseStudySlug: "baren-platform",
    problem:
      "A game community needed a production web platform and admin engine that could run on edge infrastructure without server maintenance.",
    highlights: [
      "Next.js 16 + Drizzle ORM + Neon Postgres",
      "Deployed on Cloudflare Workers edge runtime",
      "Admin control panel for live ecosystem",
    ],
  },
  {
    id: "cretivite",
    title: "Cretivite | Digital Invitation SaaS & Digital Guest Book",
    category: "fullstack",
    badge: "Live Early-Stage SaaS, Team Engineering",
    description:
      "Early-stage live SaaS for digital wedding invitations at cretivite.com. As Software Engineer on a 4-person team, I built the digital guest book core: guest management, tokenized personal guest links, RSVP/wishes dedupe, idempotent check-in API with pax limits, paid-access guards, and attendance CSV export. Also shipped accessible UI across dashboard, checkout, admin, and branded 404 pages.",
    tags: ["Next.js 16", "React 19", "TypeScript", "Prisma", "PostgreSQL", "Accessibility", "CI/CD"],
    image: "/projects/cretivite.webp",
    liveUrl: "https://cretivite.com",
    isPrivate: true,
    pinned: true,
    caseStudySlug: "cretivite",
    role: "Software Engineer",
    timeline: "2026 – Present",
    problem:
      "Hosts need a secure digital guest book to manage guests, personal links, RSVP, wishes, and event check-in while the feature stays gated behind paid custom orders.",
    highlights: [
      "Digital guest book core: guest CRUD, CSV import/export, tokenized guest links",
      "Idempotent check-in API with pax clamp and paid-access guard",
      "Accessible UI: ConfirmDialog/Toast, 16px mobile inputs, branded 404",
      "CI gate: lint, typecheck, and unit tests on every PR",
    ],
  },
  {
    id: "pongo-control-center",
    title: "Axioo Pongo Control Center & Thermal Daemon (Linux)",
    category: "systems",
    badge: "Rust Systems & GTK4 Desktop",
    description:
      "Native Rust GTK4/Libadwaita control center and privileged systemd daemon for Axioo Pongo (Clevo) laptops on Linux. Syncs GNOME Power Mode with Clevo EC profiles and Intel RAPL (PL1/PL2) limits, featuring 60s Cairo telemetry, EMA-smoothed fan curves, zero-wakeup NVIDIA RTD3 monitoring, RGB effects, and startup service management.",
    tags: ["Rust", "GTK4 / Libadwaita", "Linux Systems", "systemd Daemon", "Intel RAPL", "Clevo EC"],
    image: "/projects/pongo-control-center.webp",
    githubUrl: "https://github.com/faridfirdaus-fred/pongo-control-center",
    isPrivate: false,
  },
  {
    id: "hotspot-linux",
    title: "Linux 5 GHz Hotspot Kernel Patch (Intel Wi-Fi 6)",
    category: "systems",
    badge: "Linux Kernel & Networking",
    description:
      "Kernel-level driver patch for Intel Wi-Fi 6 (AX200/AX201 iwlmvm module) on Ubuntu/Linux that circumvents restrictive Location Aware Regulatory (LAR) to enable high-speed 5 GHz AP / hotspot mode.",
    tags: ["Linux Kernel", "Kernel Module Patching", "Networking", "C", "Bash", "Ubuntu"],
    image: "/projects/hotspot-linux.webp",
    githubUrl: "https://github.com/faridfirdaus-fred/hotspot-linux",
    isPrivate: false,
  },
  {
    id: "clevo-backlight",
    title: "Clevo Laptop RGB Keyboard Backlight Driver & CLI",
    category: "systems",
    badge: "Hardware & Linux Drivers",
    description:
      "Low-level Linux hardware utility and CLI controller for Clevo laptop barebones (NP50RNA and similar). Communicates with hardware registers to control single-zone RGB states, brightness, and colors.",
    tags: ["Linux Drivers", "Hardware Interface", "C", "CLI Tool", "System Automation"],
    image: "/projects/clevo-backlight.webp",
    githubUrl: "https://github.com/faridfirdaus-fred/clevo-backlight",
    isPrivate: false,
  },
  {
    id: "firdauscipher",
    title: "Firdaus Cipher Lab | Cryptographic Algorithms Suite",
    category: "appsec",
    badge: "Cryptography & Security Lab",
    description:
      "Client-side cryptographic testbed implementing 8 classic and contemporary cipher algorithms for text and binary streams in TypeScript, paired with an independent Ruby verification suite.",
    tags: ["Cryptography", "AppSec", "TypeScript", "Ruby", "Binary Analysis", "Security"],
    image: "/projects/firdauscipher.webp",
    githubUrl: "https://github.com/faridfirdaus-fred/firdauscipher",
    liveUrl: "https://firdauscipher.vercel.app",
    isPrivate: false,
  },
  {
    id: "pqc-tls-research",
    title: "Post-Quantum TLS 1.3 & QUIC Handshake Research",
    category: "appsec",
    badge: "PQC Research & Protocols",
    description:
      "Empirical benchmark evaluating Post-Quantum Cryptography key exchange over TLS 1.3 across HTTP/3 (QUIC) and HTTP/2, measuring packet fragmentation, handshake latency, and packet loss impact.",
    tags: ["Post-Quantum Cryptography", "TLS 1.3", "HTTP/3 QUIC", "Packet Analysis", "AppSec"],
    image: "/projects/pqc-tls-research.webp",
    isPrivate: true,
  },
  {
    id: "sdn-forensic-framework",
    title: "Automated SDN Forensic Investigation Framework",
    category: "appsec",
    badge: "Network Security & Forensics",
    description:
      "End-to-end forensic telemetry framework for Software-Defined Networks (SDN). Ingests OpenFlow traffic, correlates attack paths, performs anomaly detection, and reconstructs incident timelines.",
    tags: ["Network Forensics", "SDN", "Anomaly Detection", "AppSec", "Python", "Incident Response"],
    image: "/projects/sdn-forensic-framework.webp",
    githubUrl: "https://github.com/faridfirdaus-fred/sdn-forensic-framework",
    isPrivate: false,
  },
  {
    id: "telegram-assistant-bot",
    title: "Telegram Personal Productivity & Finance Bot",
    category: "software-engineering",
    badge: "AI Assistant & Automation",
    description:
      "Self-hosted Telegram productivity assistant built with Python and SQLite. Combines fast Indonesian shorthand parsing with multi-provider LLM intent routing (Groq, OpenRouter, Gemini) for expense tracking, WIB reminders, interactive to-dos, tagged notes, and one-click CSV/DB backups.",
    tags: ["Python", "SQLite", "Telegram Bot API", "LLM Integration", "Docker", "Automation"],
    image: "/projects/telegram-assistant-bot.webp",
    githubUrl: "https://github.com/faridfirdaus-fred/telegram-assistant-bot",
    isPrivate: false,
  },
  {
    id: "hybrid-computing-analyzer",
    title: "Distributed Hybrid Computing Performance Analyzer",
    category: "software-engineering",
    badge: "Distributed Systems & Concurrency",
    description:
      "High-performance benchmark suite pairing a FastAPI backend with a Next.js visualization dashboard to measure execution bottlenecks across thread pools, multiprocessing, and MPI (mpi4py).",
    tags: ["Distributed Systems", "FastAPI", "MPI (mpi4py)", "Next.js", "Python", "Concurrency"],
    image: "/projects/hybrid-computing-analyzer.webp",
    githubUrl: "https://github.com/faridfirdaus-fred/hybrid-computing-analyzer",
    isPrivate: false,
  },
  {
    id: "ig-unfollow-checker",
    title: "Instagram Client-Side Relationship & Privacy Tool",
    category: "software-engineering",
    badge: "Zero-Knowledge Utility",
    description:
      "Lightweight, zero-credential follower inspection tool featuring a floating interactive interface. Parses exported JSON files completely within the client browser without external telemetry or ban risk.",
    tags: ["Privacy", "Zero-Knowledge", "TypeScript", "React", "Client-Side Processing"],
    image: "/projects/ig-unfollow-checker.webp",
    githubUrl: "https://github.com/faridfirdaus-fred/ig-unfollow-checker",
    isPrivate: false,
  },
  {
    id: "calcumat",
    title: "Calcumat Calculus Computation Engine",
    category: "software-engineering",
    badge: "Algorithms & Mathematics",
    description:
      "Interactive mathematical computation platform designed for numerical calculus, complex number transformations, and matrix determinant solving with real-time algorithmic calculations.",
    tags: ["Algorithms", "Math Engine", "JavaScript", "Tailwind CSS", "Educational Tech"],
    image: "/projects/calcumat.webp",
    githubUrl: "https://github.com/faridfirdaus-fred/calculus-project",
    liveUrl: "https://faridfirdaus-fred.github.io/calculus-project/",
    isPrivate: false,
  },
  {
    id: "rapor-digital",
    title: "Rapor Digital Academic Evaluation Platform",
    category: "fullstack",
    badge: "RBAC & Data Processing",
    description:
      "Academic grade reporting platform with multi-tier role-based access control (administrators, teachers, students), Excel batch import/export pipelines, and secure session management.",
    tags: ["RBAC", "Express.js", "React", "Data Pipelines", "Authentication", "REST API"],
    image: "/projects/rapor-digital.webp",
    githubUrl: "https://github.com/faridfirdaus-fred/rapor-digital",
    isPrivate: false,
  },
  {
    id: "portofolio",
    title: "Tactile Editorial Portfolio Platform",
    category: "fullstack",
    badge: "High-Performance Web Platform",
    description:
      "Personal portfolio platform engineered on Next.js 16 App Router & React 19. Designed for snappy interactions, minimal bundle weight, subtle SVG grain texture, and clean editorial rhythm.",
    tags: ["Next.js 16", "React 19", "Tailwind CSS", "TypeScript", "Performance"],
    image: "/projects/portfolio-next.webp",
    githubUrl: "https://github.com/faridfirdaus-fred/portofolio",
    liveUrl: "https://faridfirdaus.cv/",
    isPrivate: false,
  },
];

export const flagshipProjects = projects.filter((project) => project.featured);
export const pinnedProject = projects.find((project) => project.pinned);
