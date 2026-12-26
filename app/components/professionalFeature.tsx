import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import { experience, siteConfig } from "@/data/profile";
import { projects } from "@/data/projects";

const featuredRoleProjects: Record<string, string> = {
  Cretivite: "cretivite",
  TemuTix: "temutix-platform",
};

const featuredRoles = experience
  .filter((role) => featuredRoleProjects[role.company])
  .map((role) => ({
    role,
    project: projects.find(
      (project) => project.id === featuredRoleProjects[role.company]
    ),
  }));

const ProfessionalFeature = () => {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20 border-t border-primary/15">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-2">
            Professional Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-outfit text-primary">
            Shipping inside a real product team
          </h2>
        </div>
        <Link
          href="/experience"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-70 transition-opacity shrink-0"
        >
          <span>Full experience</span>
          <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="divide-y divide-primary/15">
        {featuredRoles.map(({ role, project }) => (
          <article
            key={`${role.company}-${role.role}`}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start py-10 first:pt-0 last:pb-0"
          >
            <div className="lg:col-span-4">
              <p className="text-xs font-mono font-semibold uppercase tracking-wide text-primary/70 mb-4">
                {role.mode}
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight font-outfit text-primary">
                {role.role}
              </h3>
              <p className="mt-3 text-base font-semibold text-primary/85">
                {role.company}
              </p>
              <p className="text-xs font-mono font-semibold uppercase tracking-wide text-primary/70 mt-1">
                {role.period}
              </p>
              <p className="text-sm text-primary/80 leading-relaxed mt-4">
                {role.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {role.stack.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-surface-recessed text-primary/85 border border-primary/10"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6">
                {project?.caseStudySlug && (
                  <Link
                    href={`/work/${project.caseStudySlug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity"
                  >
                    <span>Read case study</span>
                    <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                )}
                {project?.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity"
                  >
                    <span>Visit {new URL(project.liveUrl).hostname.replace(/^www\./, "")}</span>
                    <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-8 w-full lg:border-l lg:border-primary/15 lg:pl-10">
              {project?.image && (
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-primary/10 bg-surface-recessed mb-6">
                  <Image
                    src={project.image}
                    alt={`Desktop homepage hero of ${role.company}`}
                    fill
                    quality={80}
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover"
                  />
                </div>
              )}

              <ul className="divide-y divide-primary/10">
                {role.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 py-3 text-sm text-primary/85 leading-relaxed first:pt-0 last:pb-0"
                  >
                    <FaCheckCircle
                      className="w-3.5 h-3.5 mt-1 text-accent shrink-0"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-5 pt-4 border-t border-primary/15 text-xs text-primary/70">
        Based in {siteConfig.location}. {siteConfig.availability.roles}.
      </p>
    </section>
  );
};

export default ProfessionalFeature;
