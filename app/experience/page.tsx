import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight, FaBriefcase, FaCheckCircle, FaExternalLinkAlt, FaGlobe } from "react-icons/fa";
import { education, experience, languages, siteConfig } from "@/data/profile";
import { flagshipProjects, pinnedProject, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Experience | Farid Firdaus",
  description:
    "Engineering experience of Farid Firdaus: Software Engineer at Cretivite working on digital guest book, accessible UI, backend hardening, and production SaaS delivery.",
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full surface-well text-xs font-semibold tracking-wider uppercase text-primary/90 mb-4">
            <FaBriefcase className="w-3 h-3 text-primary" aria-hidden="true" />
            <span>Experience</span>
          </div>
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
            className="text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-5"
          >
            Professional Experience
          </h2>

          <div className="space-y-6">
            {experience.map((role) => (
              <article key={`${role.company}-${role.role}`} className="rounded-3xl surface-paper p-6 sm:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-2xl font-extrabold tracking-tight font-outfit text-primary">
                      {role.role}
                    </h3>
                    <p className="text-base font-semibold text-primary/85 mt-1">
                      {role.company}
                    </p>
                  </div>
                  <div className="text-left md:text-right text-xs font-semibold text-primary/70 space-y-1 shrink-0">
                    <p>{role.period}</p>
                    <p>{role.mode}</p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-primary/80 leading-relaxed max-w-3xl mb-5">
                  {role.summary}
                </p>

                <ul className="space-y-2.5 mb-5">
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2.5 text-sm text-primary/85 leading-relaxed">
                      <FaCheckCircle
                        className="w-3.5 h-3.5 mt-1 text-primary/70 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {role.stack.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#E2DFDA] text-primary/85 border border-primary/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href={role.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  <span>Visit {role.company}</span>
                  <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Selected production projects */}
        <section aria-labelledby="selected-projects-heading" className="mb-16">
          <div className="flex items-end justify-between gap-4 mb-5">
            <h2
              id="selected-projects-heading"
              className="text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit"
            >
              Selected Engineering Work
            </h2>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:opacity-70 transition-opacity"
            >
              <span>All projects</span>
              <FaArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {selectedProjects.map((project) => (
              <article key={project.id} className="rounded-2xl surface-paper p-5 sm:p-6">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E1DED9] text-primary border border-primary/15 mb-3">
                  {project.badge}
                </span>
                <h3 className="text-lg font-bold tracking-tight font-outfit text-primary mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-primary/80 leading-relaxed mb-4">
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
                    className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity"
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
        <section aria-labelledby="education-heading" className="mb-16">
          <h2
            id="education-heading"
            className="text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-5"
          >
            Education
          </h2>
          <div className="rounded-3xl surface-paper p-6 sm:p-8">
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
                <p className="text-xs font-semibold text-primary/70 shrink-0">
                  {item.period}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Languages & availability */}
        <section className="rounded-3xl surface-paper p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-4">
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
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-4">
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
