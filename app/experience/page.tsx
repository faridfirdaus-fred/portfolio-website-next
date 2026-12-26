import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight, FaCheckCircle, FaExternalLinkAlt, FaGlobe } from "react-icons/fa";
import { education, experience, languages, siteConfig } from "@/data/profile";
import { flagshipProjects, pinnedProject, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Experience | Farid Firdaus",
  description:
    "Engineering experience of Farid Firdaus: Software Engineer at Cretivite and TemuTix — owning TemuTix frontend/UI end to end plus backend contributions across multi-tenant ticketing, digital guest book, accessibility, and production SaaS delivery.",
};

const selectedProjects = [pinnedProject, ...flagshipProjects].filter(
  (project): project is NonNullable<typeof project> => Boolean(project)
);

export default function ExperiencePage() {
  return (
    <main id="main-content" className="min-h-screen pt-24 pb-20">
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 py-8">
        {/* Header */}
        <div className="text-left mb-10 pb-8 border-b border-primary/15">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-3">
            Experience
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-outfit text-primary">
            Engineering Experience
          </h1>
          <p className="mt-3 text-base sm:text-lg text-primary/80 max-w-2xl font-normal leading-relaxed">
            Early-stage SaaS work, an internship on a pre-launch cloud
            platform, and the scope I own from data model to accessible UI and
            release checks.
          </p>
        </div>

        {/* Work Experience */}
        <section aria-labelledby="work-experience-heading" className="mb-16">
          <h2
            id="work-experience-heading"
            className="text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-6"
          >
            Professional Experience
          </h2>

          <div className="space-y-10">
            {experience.map((role) => (
              <article
                key={`${role.company}-${role.role}`}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-primary/15 pt-8"
              >
                <div className="md:col-span-4">
                  <h3 className="text-2xl font-extrabold tracking-tight leading-tight font-outfit text-primary">
                    {role.role}
                  </h3>
                  <p className="text-base font-semibold text-primary/85 mt-2">
                    {role.company}
                  </p>
                  <p className="text-xs font-mono font-semibold uppercase tracking-wide text-primary/70 mt-2">
                    {role.period}
                  </p>
                  <p className="text-xs font-mono font-semibold uppercase tracking-wide text-primary/70 mt-1">
                    {role.mode}
                  </p>
                  <a
                    href={role.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity mt-4"
                  >
                    <span>Visit {role.company}</span>
                    <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>

                <div className="md:col-span-8">
                  <p className="text-sm sm:text-base text-primary/80 leading-relaxed max-w-3xl mb-4">
                    {role.summary}
                  </p>

                  <ul className="divide-y divide-primary/10 mb-5">
                    {role.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 py-2.5 text-sm text-primary/85 leading-relaxed first:pt-0"
                      >
                        <FaCheckCircle
                          className="w-3.5 h-3.5 mt-1 text-accent shrink-0"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {role.stack.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-surface-recessed text-primary/85 border border-primary/10"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Selected production projects */}
        <section aria-labelledby="selected-projects-heading" className="mb-16">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2
              id="selected-projects-heading"
              className="text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit"
            >
              Selected Engineering Work
            </h2>
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-primary hover:opacity-70 transition-opacity"
            >
              <span>All projects</span>
              <FaArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {selectedProjects.map((project) => (
              <article
                key={project.id}
                className="border-t border-primary/20 pt-5 flex flex-col"
              >
                <span className="block text-[11px] font-mono font-bold uppercase tracking-wider text-primary/70 mb-2">
                  {project.badge}
                </span>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight font-outfit text-primary mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-primary/80 leading-relaxed mb-3">
                  {project.role ? `${project.role}. ` : ""}
                  {project.problem ?? project.description}
                </p>
                {project.highlights && (
                  <ul className="space-y-1.5 text-xs text-primary/80">
                    {project.highlights.slice(0, 2).map((highlight) => (
                      <li key={highlight} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 rounded-full bg-primary/60 shrink-0"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {project.caseStudySlug && (
                  <Link
                    href={`/work/${project.caseStudySlug}`}
                    className="inline-flex items-center gap-1.5 mt-auto pt-4 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity"
                  >
                    <span>Read case study</span>
                    <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section
          aria-labelledby="education-heading"
          className="mb-16 border-t border-primary/15 pt-8"
        >
          <h2
            id="education-heading"
            className="text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-5"
          >
            Education
          </h2>
          {education.map((item) => (
            <div
              key={item.institution}
              className="flex flex-col md:flex-row md:items-start md:justify-between gap-3"
            >
              <div>
                <h3 className="text-xl font-extrabold tracking-tight font-outfit text-primary">
                  {item.degree}
                </h3>
                <p className="text-base font-semibold text-primary/85 mt-1">
                  {item.institution}
                </p>
                <p className="text-sm text-primary/70 mt-2">{item.detail}</p>
              </div>
              <p className="text-xs font-mono font-semibold uppercase tracking-wide text-primary/70 shrink-0">
                {item.period}
              </p>
            </div>
          ))}
        </section>

        {/* Languages & availability */}
        <section className="border-t border-primary/15 pt-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-4">
              Languages
            </h2>
            <ul className="space-y-2 text-sm text-primary/85">
              {languages.map((lang) => (
                <li key={lang.name}>
                  <span className="font-semibold text-primary">{lang.name}:</span>{" "}
                  {lang.level}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-4">
              Availability
            </h2>
            <ul className="space-y-2 text-sm text-primary/85">
              <li>{siteConfig.availability.roles}</li>
              <li>{siteConfig.availability.workMode}</li>
              <li>{siteConfig.availability.focus}</li>
              <li className="flex items-center gap-2">
                <FaGlobe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity"
            >
              <span>Start a conversation</span>
              <FaArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <p className="sr-only">{projects.length} total projects in the portfolio.</p>
      </div>
    </main>
  );
}
