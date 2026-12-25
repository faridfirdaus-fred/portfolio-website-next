"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  FaArrowRight,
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
    className="group flex flex-col justify-between rounded-2xl surface-paper surface-paper-interactive p-5 sm:p-6 hover:-translate-y-1"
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
          <span className="text-[11px] font-mono font-bold tracking-wider text-primary/65">
            SYSTEM SPECIFICATION &amp; ARCHITECTURE
          </span>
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

      <h3
        className={`font-bold tracking-tight leading-snug font-outfit text-primary mb-2.5 ${
          featuredLayout ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
        }`}
      >
        {project.title}
      </h3>

      {project.role && (
        <p className="text-[11px] font-mono font-semibold uppercase tracking-wide text-primary/60 mb-2">
          {project.role}
          {project.timeline ? ` · ${project.timeline}` : ""}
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
            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#E2DFDA] text-primary/85 border border-primary/10"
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
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary bg-gradient-to-b from-[#2B1A1D] to-[#1D1113] hover:opacity-90 transition-all py-1.5 px-3 rounded-lg border border-primary/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_3px_rgba(32,19,21,0.2)]"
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
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary bg-gradient-to-b from-[#2B1A1D] to-[#1D1113] hover:opacity-90 transition-all py-1.5 px-3 rounded-lg border border-primary/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_3px_rgba(32,19,21,0.2)]"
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
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-[#F6F4F0] hover:bg-primary hover:text-secondary transition-all py-1.5 px-3 rounded-lg border border-primary/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
          >
            <FaGithub className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Source Code</span>
          </a>
        )}

        {project.isPrivate && !project.caseStudySlug && (
          <span className="text-[11px] font-mono text-primary/55 ml-auto">
            Private Repo
          </span>
        )}
      </div>
    </div>
  </motion.article>
  );
};

const WorkSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="work" className="w-full max-w-6xl mx-auto px-6 md:px-12 py-8">
      {/* Header */}
      <div className="text-left mb-10 pb-8 border-b border-primary/15">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full surface-well text-xs font-semibold tracking-wider uppercase text-primary/90 mb-4">
          <FaCode className="w-3 h-3 text-primary" aria-hidden="true" />
          <span>Software Engineering, Systems &amp; Application Security</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-outfit text-primary">
          Selected Work: SaaS, Backend Systems &amp; Security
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
                onClick={() => setActiveFilter(filter.key)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary ${
                  isActive
                    ? "bg-gradient-to-b from-[#2B1A1D] to-[#1D1113] text-secondary border border-primary/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_6px_-1px_rgba(32,19,21,0.28)]"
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
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-1.5">
                  Flagship &amp; Featured
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-outfit text-primary">
                  In-depth case studies
                </h2>
              </div>
              <span className="text-xs font-mono font-semibold text-primary/55">
                {String(caseStudyProjects.length).padStart(2, "0")} case studies ·
                Problem, trade-offs, security, results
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
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-1.5">
                  Lab &amp; Engineering Archive
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-outfit text-primary">
                  Systems, cryptography &amp; product experiments
                </h2>
              </div>
              <span className="text-xs font-mono font-semibold text-primary/55">
                {String(archiveProjects.length).padStart(2, "0")} projects
              </span>
            </div>

            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
            >
              <AnimatePresence mode="popLayout">
                {archiveProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index + caseStudyProjects.length}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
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
