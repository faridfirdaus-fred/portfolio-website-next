"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  FaArrowRight,
  FaChevronDown,
  FaGithub,
  FaExternalLinkAlt,
  FaShieldAlt,
  FaCode,
  FaTerminal,
  FaServer,
  FaLock,
} from "react-icons/fa";
import { projects, type Project, type ProjectCategory } from "@/data/projects";

const categoryFilters: { key: ProjectCategory; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "fullstack", label: "Fullstack & Cloud" },
  { key: "software-engineering", label: "Software Engineering" },
  { key: "appsec", label: "AppSec & Cryptography" },
  { key: "systems", label: "Systems & Linux" },
];

const caseStudyProjects = projects.filter(
  (project) => project.caseStudySlug && (project.featured || project.pinned)
);
const archiveProjects = projects.filter(
  (project) => !caseStudyProjects.some((item) => item.id === project.id)
);

const getCategoryIcon = (category: ProjectCategory) => {
  switch (category) {
    case "appsec":
      return <FaShieldAlt className="w-5 h-5" aria-hidden="true" />;
    case "systems":
      return <FaTerminal className="w-5 h-5" aria-hidden="true" />;
    case "fullstack":
      return <FaServer className="w-5 h-5" aria-hidden="true" />;
    default:
      return <FaCode className="w-5 h-5" aria-hidden="true" />;
  }
};

const ProjectCard = ({
  project,
  index,
  featuredLayout = false,
}: {
  project: Project;
  index: number;
  featuredLayout?: boolean;
}) => {
  const shouldReduceMotion = useReducedMotion();
  return (
  <motion.article
    layout
    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
    animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
    exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
    transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
    className="group flex flex-col justify-between rounded-xl surface-paper surface-paper-interactive p-5 sm:p-6 hover:-translate-y-1"
  >
    <div>
      {project.image ? (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden surface-well p-1 mb-5">
          <div className="relative w-full h-full rounded-[0.55rem] overflow-hidden border border-primary/10">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority={index < 2}
              quality={80}
              sizes={
                featuredLayout
                  ? "(max-width: 768px) 100vw, 560px"
                  : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
              }
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      ) : (
        <div className="relative w-full aspect-[16/9] rounded-xl surface-well p-5 mb-5 flex flex-col justify-center items-start">
          <div className="p-2.5 rounded-xl bg-primary text-secondary mb-2 shadow-sm">
            {getCategoryIcon(project.category)}
          </div>
          <span className="text-[11px] font-mono font-bold tracking-wider text-primary/70">
            SYSTEM SPECIFICATION &amp; ARCHITECTURE
          </span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-2.5">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider leading-snug bg-surface-recessed text-primary border border-primary/15">
          {project.badge}
        </span>
        {project.isPrivate && (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-primary/70 uppercase shrink-0">
            <FaLock className="w-2.5 h-2.5" aria-hidden="true" />
            <span>Proprietary</span>
          </span>
        )}
      </div>

      <h3
        className={`font-bold tracking-tight leading-snug font-outfit text-primary mb-2.5 ${
          featuredLayout ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
        }`}
      >
        {project.title}
      </h3>

      {project.role && (
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono font-semibold uppercase tracking-wide text-primary/70 mb-2">
          <span>{project.role}</span>
          {project.timeline && (
            <>
              <span aria-hidden="true" className="h-2.5 w-px bg-primary/25" />
              <span>{project.timeline}</span>
            </>
          )}
        </p>
      )}

      <p className="text-sm text-primary/80 leading-relaxed mb-5 font-normal">
        {featuredLayout
          ? project.problem ?? project.description
          : project.description}
      </p>

      {project.highlights && project.highlights.length > 0 && (
        <ul className="space-y-1.5 mb-5 text-xs text-primary/80">
          {project.highlights.slice(0, 3).map((highlight) => (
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
    </div>

    <div>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-surface-recessed text-primary/85 border border-primary/10"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-3.5 border-t border-primary/15">
        {project.caseStudySlug && (
          <Link
            href={`/work/${project.caseStudySlug}`}
            aria-label={`Read case study for ${project.title}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary bg-primary hover:bg-primary-elevated transition-colors py-1.5 px-3 rounded-lg border border-primary"
          >
            <span>Read Case Study</span>
            <FaArrowRight className="w-3 h-3" aria-hidden="true" />
          </Link>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View live site or deployment of ${project.title}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary bg-primary hover:bg-primary-elevated transition-colors py-1.5 px-3 rounded-lg border border-primary"
          >
            <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
            <span>{project.isPrivate ? "Live Platform" : "Live Demo"}</span>
          </a>
        )}

        {project.githubUrl && !project.isPrivate && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View source code of ${project.title} on GitHub`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-surface-elevated hover:bg-primary hover:text-secondary transition-colors py-1.5 px-3 rounded-lg border border-primary/20"
          >
            <FaGithub className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Source Code</span>
          </a>
        )}

        {project.isPrivate && !project.caseStudySlug && (
          <span className="text-[11px] font-mono text-primary/70 ml-auto">
            Private Repo
          </span>
        )}
      </div>
    </div>
  </motion.article>
  );
};

const ArchiveRow = ({ project, index }: { project: Project; index: number }) => {
  const shouldReduceMotion = useReducedMotion();
  const titleLink = project.caseStudySlug
    ? `/work/${project.caseStudySlug}`
    : project.liveUrl ?? project.githubUrl;

  return (
    <motion.article
      layout
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
      className="group grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 py-6 items-center"
    >
      <div className="sm:col-span-3 lg:col-span-2 relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-primary/10 bg-surface-recessed">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            quality={75}
            sizes="(max-width: 640px) 100vw, 220px"
            className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-primary/50">
            {getCategoryIcon(project.category)}
          </div>
        )}
      </div>

      <div className="sm:col-span-6 lg:col-span-7">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono font-semibold uppercase tracking-wide text-primary/70 mb-1.5">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden="true" className="h-3 w-px bg-primary/25" />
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
          {titleLink ? (
            <Link
              href={titleLink}
              className="hover:underline underline-offset-4 decoration-primary/40"
            >
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>

        <p className="text-sm text-primary/80 leading-relaxed line-clamp-2">
          {project.description}
        </p>
        <p className="mt-2 text-[11px] font-mono text-primary/70 leading-relaxed">
          {project.tags.slice(0, 5).join(", ")}
        </p>
      </div>

      <div className="sm:col-span-3 flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-1.5">
        {project.caseStudySlug && (
          <Link
            href={`/work/${project.caseStudySlug}`}
            aria-label={`Read case study for ${project.title}`}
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
            aria-label={`Visit live site for ${project.title}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary/75 hover:text-primary transition-colors"
          >
            <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
            <span>Live demo</span>
          </a>
        )}
        {project.githubUrl && !project.isPrivate && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View source code of ${project.title} on GitHub`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary/75 hover:text-primary transition-colors"
          >
            <FaGithub className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Source</span>
          </a>
        )}
      </div>
    </motion.article>
  );
};

const ARCHIVE_PAGE_SIZE = 6;

const WorkSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [visibleArchiveCount, setVisibleArchiveCount] = useState(ARCHIVE_PAGE_SIZE);

  const handleFilterChange = (filter: ProjectCategory) => {
    setActiveFilter(filter);
    setVisibleArchiveCount(ARCHIVE_PAGE_SIZE);
  };

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const visibleArchiveProjects = archiveProjects.slice(0, visibleArchiveCount);
  const remainingArchiveCount = archiveProjects.length - visibleArchiveProjects.length;
  const isArchiveExpanded = visibleArchiveCount > ARCHIVE_PAGE_SIZE;

  return (
    <section id="work" className="w-full max-w-6xl mx-auto px-6 md:px-12 py-8">
      {/* Header */}
      <div className="text-left mb-10 pb-8 border-b border-primary/15">
        <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-3">
          Software Engineering, Systems &amp; Application Security
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-outfit text-primary">
          Selected Work: Fullstack Products &amp; Security
        </h1>
        <p className="mt-3 text-base sm:text-lg text-primary/80 max-w-2xl font-normal leading-relaxed">
          Flagship case studies first, followed by the wider lab and engineering
          archive: systems tooling, cryptography, web platforms, and experiments.
        </p>

        {/* Filter Tags */}
        <div className="flex flex-wrap items-center gap-2 mt-8">
          {categoryFilters.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleFilterChange(filter.key)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary ${
                  isActive
                    ? "bg-primary text-secondary border border-primary"
                    : "surface-paper text-primary hover:border-primary/35 hover:-translate-y-0.5"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeFilter === "all" ? (
        <div className="space-y-16">
          {/* Case studies */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-5">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-1.5">
                  Flagship &amp; Featured
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-outfit text-primary">
                  In-depth case studies
                </h2>
              </div>
              <span className="flex flex-col items-start gap-1 text-xs font-mono font-semibold text-primary/70 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-1">
                <span>{String(caseStudyProjects.length).padStart(2, "0")} case studies</span>
                <span aria-hidden="true" className="hidden sm:inline-block h-3 w-px bg-primary/20" />
                <span>Problem, trade-offs, security, results</span>
              </span>
            </div>

            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
            >
              <AnimatePresence mode="popLayout">
                {caseStudyProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    featuredLayout
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Archive */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-5 pt-8 border-t border-primary/15">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-1.5">
                  Lab &amp; Engineering Archive
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-outfit text-primary">
                  Systems, cryptography &amp; product experiments
                </h2>
              </div>
              <span className="text-xs font-mono font-semibold text-primary/70">
                {String(archiveProjects.length).padStart(2, "0")} projects
              </span>
            </div>

            <motion.div
              layout
              id="archive-projects"
              className="border-y border-primary/15 divide-y divide-primary/15"
            >
              <AnimatePresence initial={false}>
                {visibleArchiveProjects.map((project, index) => (
                  <ArchiveRow
                    key={project.id}
                    project={project}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {archiveProjects.length > ARCHIVE_PAGE_SIZE && (
              <div className="mt-9 flex flex-col items-center gap-3 border-t border-primary/15 pt-7">
                <p className="text-xs font-mono text-primary/70" aria-live="polite">
                  Showing {visibleArchiveProjects.length} of {archiveProjects.length} archive projects
                </p>
                {remainingArchiveCount > 0 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleArchiveCount((count) =>
                        Math.min(count + ARCHIVE_PAGE_SIZE, archiveProjects.length)
                      )
                    }
                    aria-controls="archive-projects"
                    className="inline-flex items-center gap-1.5 rounded-full surface-paper px-5 py-2 text-xs sm:text-sm font-semibold text-primary transition-all duration-150 hover:border-primary/35 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
                  >
                    <span>Show more projects ({remainingArchiveCount} remaining)</span>
                    <FaChevronDown className="w-3 h-3" aria-hidden="true" />
                  </button>
                ) : (
                  isArchiveExpanded && (
                    <button
                      type="button"
                      onClick={() => setVisibleArchiveCount(ARCHIVE_PAGE_SIZE)}
                      aria-controls="archive-projects"
                      className="inline-flex items-center gap-1.5 rounded-full surface-paper px-5 py-2 text-xs sm:text-sm font-semibold text-primary transition-all duration-150 hover:border-primary/35 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
                    >
                      <span>Show fewer projects</span>
                      <FaChevronDown className="w-3 h-3 rotate-180" aria-hidden="true" />
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                featuredLayout={Boolean(project.caseStudySlug)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
};

export default WorkSection;
