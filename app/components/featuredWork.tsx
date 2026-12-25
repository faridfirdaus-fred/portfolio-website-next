import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaExternalLinkAlt, FaLock } from "react-icons/fa";
import { flagshipProjects } from "@/data/projects";

const FeaturedWork = () => {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 pb-6 border-b border-primary/15">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-2">
            Flagship Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-outfit text-primary">
            Systems engineered for revenue, uptime, and security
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {flagshipProjects.map((project, index) => (
          <article
            key={project.id}
            className="group flex flex-col rounded-2xl surface-paper surface-paper-interactive p-5 hover:-translate-y-1"
          >
            {project.image && (
              <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden surface-well p-1 mb-4">
                <div className="relative w-full h-full rounded-[0.55rem] overflow-hidden border border-primary/10">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority={index === 0}
                    quality={80}
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E1DED9] text-primary border border-primary/15 truncate">
                {project.badge}
              </span>
              {project.isPrivate && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-primary/65 uppercase shrink-0">
                  <FaLock className="w-2.5 h-2.5" aria-hidden="true" />
                  <span>Proprietary</span>
                </span>
              )}
            </div>

            <h3 className="text-lg font-bold tracking-tight leading-snug font-outfit text-primary mb-2">
              {project.title}
            </h3>

            <p className="text-sm text-primary/80 leading-relaxed mb-4">
              {project.problem ?? project.description}
            </p>

            {project.highlights && (
              <ul className="space-y-1.5 mb-5 text-xs text-primary/80">
                {project.highlights.map((highlight) => (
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

            <div className="mt-auto flex items-center gap-3 pt-3.5 border-t border-primary/15">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live platform for ${project.title}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary bg-gradient-to-b from-[#2B1A1D] to-[#1D1113] hover:opacity-90 transition-all py-1.5 px-3 rounded-lg border border-primary/80"
                >
                  <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
                  <span>Live Platform</span>
                </a>
              )}
              {project.caseStudySlug ? (
                <Link
                  href={`/work/${project.caseStudySlug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:opacity-70 transition-opacity ml-auto"
                >
                  <span>Read case study</span>
                  <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:opacity-70 transition-opacity ml-auto"
                >
                  <span>Details</span>
                  <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FeaturedWork;
