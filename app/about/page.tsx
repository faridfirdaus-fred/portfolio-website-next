import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import { capabilities, education, languages, siteConfig, skillGroups } from "@/data/profile";

export const metadata: Metadata = {
  title: "About | Farid Firdaus",
  description:
    "About Farid Firdaus: fullstack software engineer working across polished frontend interfaces, backend systems, application security, and production SaaS delivery.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="min-h-screen pt-24 pb-20">
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 py-8">
        {/* Header */}
        <div className="text-left mb-10 pb-8 border-b border-primary/15">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-3">
            About
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-outfit text-primary max-w-3xl">
            Engineer with a security-first bias
          </h1>
          <p className="mt-3 text-base sm:text-lg text-primary/80 max-w-2xl font-normal leading-relaxed">
            I build production software where correctness, access control, and
            operational reliability matter as much as the interface.
          </p>
        </div>

        {/* Bio */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-primary/85 leading-relaxed">
            <p>
              I am a software engineer working across frontend, backend, and
              application security. My experience includes building an
              early-stage live SaaS (Cretivite), a multi-tenant event ticketing
              platform in development (TemuTix), a pre-launch cloud platform
              (EGCloud), and an edge-deployed game platform (Baren).
            </p>
            <p>
              At Cretivite I work on the digital guest book core: guest
              management, tokenized personal links, RSVP and wishes handling,
              idempotent check-in, paid-access guards, and attendance exports.
              Alongside that I improve accessibility and UI consistency across
              dashboard, checkout, admin, and 404 flows, and keep release checks
              automated through CI.
            </p>
            <p>
              At TemuTix I own the entire frontend/UI end to end — from event
              discovery and checkout to Tiket Saya and TemuTix Studio — while
              contributing to backend domain models, Redis-backed single
              inventory reservations, NIK-bound purchase limits, server-side
              QR check-in, and auditable settlement ledgers.
            </p>
            <p>
              Outside product work I maintain open-source systems tooling:
              Rust GTK4 control centers, Linux kernel patches, hardware drivers,
              and security research experiments. I care about clear trade-offs,
              measurable outcomes, and systems that stay dependable after launch.
            </p>
          </div>

          <aside className="lg:col-span-5 rounded-2xl surface-paper p-6 sm:p-8">
            <h2 className="text-lg font-bold tracking-tight font-outfit text-primary mb-4">
              At a Glance
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-primary/70 font-outfit">
                  Role
                </dt>
                <dd className="text-primary/85 mt-0.5">{siteConfig.role}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-primary/70 font-outfit">
                  Location
                </dt>
                <dd className="text-primary/85 mt-0.5">{siteConfig.location}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-primary/70 font-outfit">
                  Availability
                </dt>
                <dd className="text-primary/85 mt-0.5">
                  {siteConfig.availability.roles}. {siteConfig.availability.workMode}.
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-primary/70 font-outfit">
                  Education
                </dt>
                <dd className="text-primary/85 mt-0.5">
                  {education[0].degree}, {education[0].institution}.{" "}
                  {education[0].detail}. {education[0].period}.
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-primary/70 font-outfit">
                  Languages
                </dt>
                <dd className="text-primary/85 mt-0.5">
                  {languages.map((lang) => `${lang.name} (${lang.level})`).join(", ")}
                </dd>
              </div>
            </dl>

            <div className="mt-6 pt-5 border-t border-primary/15 flex flex-wrap gap-2">
              <a
                href={siteConfig.cv.en}
                download="farid_firdaus_cv_english.pdf"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold bg-primary text-secondary hover:opacity-90 transition-opacity"
              >
                <FaDownload className="w-3 h-3" aria-hidden="true" />
                <span>CV (EN)</span>
              </a>
              <a
                href={siteConfig.cv.id}
                download="farid_firdaus_cv_indonesia.pdf"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border border-primary/30 text-primary hover:bg-primary hover:text-secondary transition-all"
              >
                <FaDownload className="w-3 h-3" aria-hidden="true" />
                <span>CV (ID)</span>
              </a>
            </div>
          </aside>
        </section>

        {/* Focus */}
        <section className="mb-16">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-5">
            What I Focus On
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-8">
            {capabilities.map((capability, index) => (
              <article
                key={capability.title}
                className="border-t border-primary/20 pt-5 flex flex-col"
              >
                <span className="text-xs font-mono font-bold text-primary/70 mb-3 block">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-bold tracking-tight font-outfit text-primary mb-2">
                  {capability.title}
                </h3>
                <p className="text-sm text-primary/80 leading-relaxed mb-4">
                  {capability.description}
                </p>
                <p className="mt-auto pt-4 border-t border-primary/10 text-xs font-semibold text-primary/70">
                  {capability.proof}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-16">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-5">
            Skills &amp; Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {skillGroups.map((group) => (
              <article
                key={group.label}
                className="border-t border-primary/20 pt-5"
              >
                <h3 className="text-base font-bold tracking-tight font-outfit text-primary mb-3">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-surface-recessed text-primary/85 border border-primary/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="rounded-2xl surface-paper p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight font-outfit text-primary">
              Want the short version?
            </h2>
            <p className="text-sm text-primary/75 mt-1">
              Download the CV or review the production work first.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold bg-primary text-secondary hover:opacity-90 transition-opacity"
            >
              <span>View Work</span>
              <FaArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
            <Link
              href="/notes"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border border-primary/30 text-primary hover:bg-primary hover:text-secondary transition-all"
            >
              <span>Engineering Notes</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border border-primary/30 text-primary hover:bg-primary hover:text-secondary transition-all"
            >
              <span>Contact</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
