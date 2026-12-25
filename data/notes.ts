export interface NoteSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface EngineeringNote {
  slug: string;
  title: string;
  summary: string;
  category: string;
  readingTime: string;
  relatedCaseStudySlug?: string;
  relatedCaseStudyLabel?: string;
  sections: NoteSection[];
  takeaways: string[];
  stack: string[];
}

export const engineeringNotes: EngineeringNote[] = [
  {
    slug: "idempotent-check-in-guest-book",
    title:
      "Idempotent Check-In: Designing a Venue Guest Book That Survives Flaky Connections",
    summary:
      "How the Cretivite digital guest book keeps attendance accurate when venue staff double-tap, reconnect, or undo a mistaken check-in.",
    category: "Product Engineering",
    readingTime: "4 min read",
    relatedCaseStudySlug: "cretivite",
    relatedCaseStudyLabel: "Cretivite case study",
    sections: [
      {
        heading: "The real venue problem",
        paragraphs: [
          "On the day of an event, check-in happens on a phone in a crowded room, often on a weak mobile connection. Staff may tap twice because the UI has not responded yet, reload the page, or realize they checked in the wrong guest and need to undo it. A naive endpoint that sets a timestamp on every request will either overwrite the real arrival time or produce inconsistent attendance counts.",
          "For the Cretivite digital guest book, check-in had to answer one question reliably: who actually arrived, with how many people, and when?",
        ],
      },
      {
        heading: "Model the state, not the click",
        paragraphs: [
          "We extended the existing guest model with checkedInAt and checkedInPax rather than creating a separate event log that could drift from the guest record. The write path is idempotent: repeating a check-in request for an already checked-in guest keeps the original timestamp instead of replacing it.",
          "The expected pax is clamped by a small pure helper so invalid or out-of-range values cannot inflate attendance. Being a pure function made it straightforward to unit test across edge values.",
        ],
      },
      {
        heading: "Undo is a first-class action",
        paragraphs: [
          "Mistakes happen at the door, so undo clears the check-in fields without deleting the guest or their RSVP. Reports can then distinguish between not-yet-arrived and corrected entries, and CSV exports carry effective pax with sensible fallbacks.",
        ],
        bullets: [
          "Clamp pax into a valid range before writing.",
          "Preserve the first check-in timestamp on repeated requests.",
          "Keep undo separate from guest deletion.",
          "Export check-in status, timestamp, and effective pax for reconciliation.",
        ],
      },
      {
        heading: "What I would test next",
        paragraphs: [
          "Idempotency at the API layer prevents double-tap damage, but a production system also benefits from explicit concurrency tests that fire simultaneous requests and verify only one timestamp is persisted. That is the next hardening step I would add as event volume grows.",
        ],
      },
    ],
    takeaways: [
      "Make write endpoints safe to repeat before optimizing the UI.",
      "Extract validation rules like pax clamping into pure, tested helpers.",
      "Treat undo as a deliberate workflow, not a data deletion shortcut.",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
  },
  {
    slug: "returning-404-is-a-security-control",
    title:
      "Returning 404 Is a Security Control: Tenant Isolation in a CaaS Platform",
    summary:
      "Lessons from hardening multi-tenant workspaces on EGCloud: why cross-tenant access should look like a missing resource, and how a BFF keeps tokens out of the browser.",
    category: "Application Security",
    readingTime: "4 min read",
    relatedCaseStudySlug: "egcloud-caas",
    relatedCaseStudyLabel: "EGCloud case study",
    sections: [
      {
        heading: "Two failures hide behind one bad check",
        paragraphs: [
          "Multi-tenant platforms face two separate risks when authorization is incomplete. The obvious one is unauthorized access: a user from tenant A reads or changes a resource in tenant B. The subtler one is information leakage: the API answers 403 Forbidden for objects the user does not own, which confirms the object exists and lets an attacker enumerate valid IDs.",
          "On EGCloud, workspace-scoped routes needed a consistent rule instead: authorize the request on the server, and if the resource does not belong to the caller's workspace, respond as if it does not exist.",
        ],
      },
      {
        heading: "Keep the token on the server",
        paragraphs: [
          "The frontend runs as a Next.js Backend-for-Frontend. The browser holds only an encrypted HttpOnly JWE session cookie; the BFF attaches the backend bearer token when it talks to the API. That means browser-side JavaScript never sees the raw token, and an XSS bug cannot simply read it from localStorage.",
          "Role checks for Owner, Admin, and Member live on the backend. The UI can hide controls for clarity, but hiding a button is never treated as authorization.",
        ],
      },
      {
        heading: "Why 404 is worth the deliberate choice",
        paragraphs: [
          "Returning 404 for cross-tenant object IDs removes the existence oracle while keeping the response consistent for legitimate not-found cases. It also gives frontend and QA one clear contract: any object outside your workspace behaves exactly like an object that does not exist.",
        ],
        bullets: [
          "Authenticate at the session boundary.",
          "Check role and ownership on the backend for every workspace-scoped request.",
          "Answer cross-tenant access with 404.",
          "Never serialize backend tokens into client state.",
        ],
      },
      {
        heading: "Trade-off and follow-up",
        paragraphs: [
          "The cost is that debugging suspected permission problems requires server-side audit logs, because the client only sees a 404. That is an acceptable trade when the alternative is leaking tenant structure. The next step would be structured authorization logs with request IDs so support can trace denials without exposing them to the caller.",
        ],
      },
    ],
    takeaways: [
      "A BFF limits the blast radius of frontend compromise by keeping raw tokens server-side.",
      "Returning 404 for cross-tenant resources prevents ID enumeration.",
      "Authorization must be enforced on the backend; UI hiding is only UX.",
    ],
    stack: ["Next.js", "TypeScript", "NestJS", "JWE", "RBAC"],
  },
  {
    slug: "one-inventory-two-channels",
    title:
      "One Inventory, Two Sales Channels: Preventing Oversell and Scalping in TemuTix",
    summary:
      "The design decisions behind a ticketing platform that treats online and on-site sales as one inventory and makes the server the source of truth for money and access.",
    category: "Backend Architecture",
    readingTime: "4 min read",
    relatedCaseStudySlug: "temutix-platform",
    relatedCaseStudyLabel: "TemuTix case study",
    sections: [
      {
        heading: "Why two inventories fail at the gate",
        paragraphs: [
          "Many event operations start with one system for online sales and another spreadsheet or counter for walk-ins. The two counts drift, especially during a ticket drop or a busy door. When they drift, organizers either oversell capacity or hold seats they cannot sell.",
          "TemuTix models online and on-the-spot sales against a single inventory, with reservation handling designed for spikes and server-side validation for every gate decision.",
        ],
      },
      {
        heading: "Identity-bound limits",
        paragraphs: [
          "Scalping is not just a pricing problem; it is an identity problem. The platform collects NIK per ticket holder and enforces purchase limits across orders and channels. Group purchases remain possible, but the same verified identity cannot be used to hoard inventory.",
          "Because NIK is sensitive personal data, it is masked by default in the UI and unmasking is treated as an explicit, auditable action.",
        ],
      },
      {
        heading: "The server owns money, quota, and check-in",
        paragraphs: [
          "Optimistic UI is useful for browsing, but dangerous for payments and access. On TemuTix, the backend decides payment status, quota, limits, and QR check-in validity. The frontend renders those states and surfaces specific rejection reasons such as sold out, limit reached, expired, or already used.",
          "Financial flows are modeled as ledgers for orders, refunds, affiliate commissions, and settlements, which keeps each entry traceable instead of mutating a single aggregate total.",
        ],
        bullets: [
          "One inventory serves online and gate channels.",
          "NIK-bound limits apply across orders and channels.",
          "QR tickets are validated on the server at check-in.",
          "Ledgers keep financial movements auditable.",
          "PII is masked by default.",
        ],
      },
      {
        heading: "What pre-launch rigor buys",
        paragraphs: [
          "TemuTix is still in development, so there are no business metrics to report yet. The trade-off we chose is to invest early in domain modeling and tests: 46 Prisma models and over a thousand backend test cases. It is slower to demo than a thin prototype, but it reduces the chance that oversell or reconciliation bugs appear only when real money is moving.",
        ],
      },
    ],
    takeaways: [
      "Unify inventory and enforce limits on the server before optimizing checkout UI.",
      "Design financial records as ledgers so refunds and settlements can be audited.",
      "Pre-launch is the cheapest time to build tests around money and access paths.",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "Next.js"],
  },
];

export const notesBySlug = new Map(
  engineeringNotes.map((note) => [note.slug, note])
);

export const noteSlugs = new Set(engineeringNotes.map((note) => note.slug));
