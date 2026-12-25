import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaBriefcase, FaCheckCircle } from "react-icons/fa";
import { experience, siteConfig } from "@/data/profile";
import { projects } from "@/data/projects";

const CretiviteFeature = () => {
  const role = experience[0];
  const cretivite = projects.find((project) => project.id === "cretivite");

  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20 border-t border-primary/15">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-2">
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

      <div className="rounded-3xl surface-paper p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full surface-well text-[11px] font-bold uppercase tracking-wider text-primary/80 mb-4">
            <FaBriefcase className="w-3 h-3" aria-hidden="true" />
            <span>{role.mode}</span>
          </div>
          <h3 className="text-2xl font-extrabold tracking-tight font-outfit text-primary">
            {role.role}
          </h3>
          <p className="text-base font-semibold text-primary/80 mt-1">
            {role.company} · {role.period}
          </p>
          <p className="text-sm text-primary/75 leading-relaxed mt-3">
            {role.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {role.stack.map((item) => (
              <span
                key={item}
                className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#E2DFDA] text-primary/85 border border-primary/10"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6">
            {cretivite?.caseStudySlug && (
              <Link
                href={`/work/${cretivite.caseStudySlug}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity"
              >
                <span>Read case study</span>
                <FaArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            )}
            {cretivite?.liveUrl && (
              <a
                href={cretivite.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity"
              >
                <span>Visit cretivite.com</span>
                <FaArrowRight className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 w-full">
          {cretivite?.image && (
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden surface-well p-1 mb-5">
              <div className="relative w-full h-full rounded-[0.8rem] overflow-hidden border border-primary/10">
                <Image
                  src={cretivite.image}
                  alt={cretivite.title}
                  fill
                  quality={80}
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          <ul className="space-y-2.5">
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

          <p className="mt-5 pt-4 border-t border-primary/15 text-xs text-primary/65">
            Based in {siteConfig.location}. {siteConfig.availability.roles}.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CretiviteFeature;
