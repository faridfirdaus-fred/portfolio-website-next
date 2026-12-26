import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaExternalLinkAlt, FaLock } from "react-icons/fa";
import { flagshipProjects } from "@/data/projects";

const FeaturedWork = () => {
  const [leadProject, ...secondaryProjects] = flagshipProjects;

  if (!leadProject) return null;

  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 pb-6 border-b border-primary/15">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-2">
            Flagship Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-outfit text-primary">
            Products engineered for revenue, uptime, and security
          </h2>
        </div>
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-70 transition-opacity shrink-0"
        >
          <span>View all work</span>
          <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Lead project: split editorial feature */}
      <article className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pb-10 border-b border-primary/15">
        {leadProject.image && (
          <div className="lg:col-span-7 relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-primary/10 bg-surface-recessed">
            <Image
              src={leadProject.image}
              alt={leadProject.title}
              fill
              priority
              quality={80}
              sizes="(max-width: 1024px) 100vw, 700px"
              className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
        )}

        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3 text-[11px] font-mono font-semibold uppercase tracking-wide text-primary/70">
            <span>{leadProject.badge}</span>
            {leadProject.isPrivate && (
              <>
                <span aria-hidden="true" className="h-3 w-px bg-primary/25" />
                <span className="inline-flex items-center gap-1">
                  <FaLock className="w-2.5 h-2.5" aria-hidden="true" />
                  <span>Proprietary</span>
                </span>
              </>
            )}
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight font-outfit text-primary">
            {leadProject.title}
          </h3>

          <p className="mt-3 text-sm sm:text-base text-primary/80 leading-relaxed">
            {leadProject.problem ?? leadProject.description}
          </p>

          {leadProject.highlights && (
            <ul className="mt-4 space-y-1.5 text-xs text-primary/80">
              {leadProject.highlights.map((highlight) => (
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

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            {leadProject.caseStudySlug && (
              <Link
                href={`/work/${leadProject.caseStudySlug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary bg-primary hover:bg-primary-elevated transition-colors py-2 px-3.5 rounded-lg border border-primary"
              >
                <span>Read case study</span>
                <FaArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            )}
            {leadProject.liveUrl && (
              <a
                href={leadProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity"
              >
                <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
                <span>Live platform</span>
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Secondary projects: hairline rows instead of equal cards */}
      <div className="divide-y divide-primary/15">
        {secondaryProjects.map((project) => (
          <article
            key={project.id}
            className="group grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 py-6 items-center"
          >
            {project.image && (
              <div className="sm:col-span-3 relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-primary/10 bg-surface-recessed">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  quality={75}
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
            )}

            <div className={project.image ? "sm:col-span-6" : "sm:col-span-9"}>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono font-semibold uppercase tracking-wide text-primary/70 mb-1.5">
                <span>{project.badge}</span>
                {project.isPrivate && (
                  <>
                    <span aria-hidden="true" className="h-3 w-px bg-primary/25" />
                    <span className="inline-flex items-center gap-1">
                      <FaLock className="w-2.5 h-2.5" aria-hidden="true" />
                      <span>Proprietary</span>
                    </span>
                  </>
                )}
              </div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight leading-snug font-outfit text-primary mb-1.5">
                {project.title}
              </h3>
              <p className="text-sm text-primary/80 leading-relaxed line-clamp-2">
                {project.problem ?? project.description}
              </p>
            </div>

            <div className="sm:col-span-3 flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-2">
              {project.caseStudySlug && (
                <Link
                  href={`/work/${project.caseStudySlug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  <span>Read case study</span>
                  <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary/70 hover:text-primary transition-colors"
                >
                  <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
                  <span>Live</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FeaturedWork;
