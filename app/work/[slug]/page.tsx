import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaExternalLinkAlt,
  FaGithub,
  FaLock,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";
import { caseStudies, caseStudiesBySlug } from "@/data/caseStudies";
import { projects } from "@/data/projects";
import { engineeringNotes } from "@/data/notes";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = caseStudiesBySlug.get(slug);
  if (!caseStudy) {
    return { title: "Case Study Not Found | Farid Firdaus" };
  }

  const project = projects.find((item) => item.caseStudySlug === slug);

  return {
    title: `${project?.title ?? "Case Study"} | Case Study`,
    description: caseStudy.summary,
    openGraph: {
      title: `${project?.title ?? "Case Study"} | Farid Firdaus`,
      description: caseStudy.summary,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project?.title ?? "Case Study"} | Farid Firdaus`,
      description: caseStudy.summary,
    },
  };
}

const CaseStudyPage = async ({ params }: CaseStudyPageProps) => {
  const { slug } = await params;
  const caseStudy = caseStudiesBySlug.get(slug);
  if (!caseStudy) {
    notFound();
  }

  const project = projects.find((item) => item.caseStudySlug === slug);
  const relatedNote = engineeringNotes.find(
    (note) => note.relatedCaseStudySlug === slug
  );

  return (
    <main id="main-content" className="min-h-screen pt-24 pb-20">
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary/70 hover:text-primary transition-colors"
          >
            <FaArrowLeft className="w-3 h-3" aria-hidden="true" />
            <span>Back to all work</span>
          </Link>
        </nav>

        {/* Hero */}
        <header className="mb-12 pb-8 border-b border-primary/15">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full surface-well text-[11px] font-bold uppercase tracking-wider text-primary/85">
              <FaShieldAlt className="w-3 h-3" aria-hidden="true" />
              <span>Case Study</span>
            </span>
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E1DED9] text-primary border border-primary/15">
              {caseStudy.status}
            </span>
            {project?.isPrivate && (
              <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-primary/65 uppercase">
                <FaLock className="w-2.5 h-2.5" aria-hidden="true" />
                <span>Proprietary</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-outfit text-primary max-w-4xl">
            {project?.title ?? "Case Study"}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-primary/80 max-w-3xl leading-relaxed">
            {caseStudy.summary}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-primary/15 text-sm">
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-primary/55 font-outfit mb-1">
                Role
              </dt>
              <dd className="font-semibold text-primary/85">{caseStudy.role}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-primary/55 font-outfit mb-1">
                Timeline
              </dt>
              <dd className="font-semibold text-primary/85">{caseStudy.timeline}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-primary/55 font-outfit mb-1">
                Context
              </dt>
              <dd className="font-semibold text-primary/85">{caseStudy.team ?? "Independent project"}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-primary/55 font-outfit mb-1">
                Status
              </dt>
              <dd className="font-semibold text-primary/85">{caseStudy.status}</dd>
            </div>
          </dl>

          {(project?.liveUrl || project?.githubUrl) && (
            <div className="flex flex-wrap items-center gap-3 mt-7">
              {project?.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary bg-gradient-to-b from-[#2B1A1D] to-[#1D1113] hover:opacity-90 transition-all py-2 px-3.5 rounded-lg border border-primary/80"
                >
                  <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
                  <span>Visit Live Product</span>
                </a>
              )}
              {project?.githubUrl && !project.isPrivate && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-[#F6F4F0] hover:bg-primary hover:text-secondary transition-all py-2 px-3.5 rounded-lg border border-primary/20"
                >
                  <FaGithub className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          )}
        </header>

        {/* Product visual */}
        {project?.image && (
          <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden surface-well p-1.5 mb-14">
            <div className="relative w-full h-full rounded-[1.2rem] overflow-hidden border border-primary/10">
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                quality={85}
                sizes="(max-width: 1152px) 100vw, 1100px"
                className="object-cover"
              />
            </div>
          </div>
        )}

        {/* Business context + Problem */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-3">
              Business Context
            </span>
            <p className="text-base text-primary/85 leading-relaxed">
              {caseStudy.businessContext}
            </p>
          </div>

          <div className="lg:col-span-7 rounded-3xl surface-paper p-6 sm:p-8">
            <h2 className="text-xl font-extrabold tracking-tight font-outfit text-primary mb-4">
              The Problem
            </h2>
            <ul className="space-y-3">
              {caseStudy.problem.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-primary/85 leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-primary/60 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Constraints */}
        <section className="mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-4">
            Constraints &amp; Trade-offs
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {caseStudy.constraints.map((constraint, index) => (
              <article key={constraint} className="rounded-2xl surface-paper p-5 sm:p-6">
                <span className="text-xs font-mono font-bold text-primary/50 mb-3 block">
                  0{index + 1}
                </span>
                <p className="text-sm text-primary/85 leading-relaxed">{constraint}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Approach */}
        <section className="mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-4">
            Engineering Approach
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {caseStudy.approach.map((item) => (
              <article key={item.title} className="rounded-2xl surface-paper p-5 sm:p-6">
                <h3 className="text-lg font-bold tracking-tight font-outfit text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-primary/80 leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Security */}
        <section className="mb-14 rounded-3xl bg-espresso-band text-secondary p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-6">
            <FaShieldAlt className="w-4 h-4" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] font-outfit text-secondary/70">
              Security &amp; Reliability Decisions
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudy.security.map((item) => (
              <article key={item.title} className="border-t border-secondary/15 pt-4">
                <h3 className="text-base font-bold tracking-tight font-outfit text-secondary mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-secondary/75 leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Results */}
        <section className="mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-4">
            Verified Results
          </span>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {caseStudy.results.map((result) => (
              <div key={result.label} className="rounded-2xl surface-paper p-5">
                <div className="text-2xl sm:text-3xl font-extrabold tracking-tight font-outfit text-primary">
                  {result.value}
                </div>
                <div className="text-xs font-semibold text-primary/65 mt-1.5 leading-snug">
                  {result.label}
                </div>
              </div>
            ))}
          </div>
          {caseStudy.resultsNote && (
            <p className="mt-4 text-xs text-primary/60 leading-relaxed max-w-3xl">
              {caseStudy.resultsNote}
            </p>
          )}
        </section>

        {/* Stack + Lessons */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-4">
              Stack
            </span>
            <div className="flex flex-wrap gap-1.5">
              {caseStudy.stack.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#E2DFDA] text-primary/85 border border-primary/10"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl surface-paper p-6 sm:p-8">
            <h2 className="text-xl font-extrabold tracking-tight font-outfit text-primary mb-4">
              What I Took Away
            </h2>
            <ul className="space-y-3">
              {caseStudy.lessons.map((lesson) => (
                <li key={lesson} className="flex gap-2.5 text-sm text-primary/85 leading-relaxed">
                  <FaCheckCircle
                    className="w-3.5 h-3.5 mt-1 text-primary/70 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related engineering note */}
        {relatedNote && (
          <section className="mb-8 rounded-3xl surface-paper p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-1.5">
                Engineering Note
              </span>
              <p className="text-base font-bold tracking-tight font-outfit text-primary">
                {relatedNote.title}
              </p>
            </div>
            <Link
              href={`/notes/${relatedNote.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity shrink-0"
            >
              <span>Read note</span>
              <FaArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </section>
        )}

        {/* Cross links */}
        <section className="rounded-3xl surface-paper p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-2">
                <FaUsers className="w-3 h-3" aria-hidden="true" />
                <span>More Case Studies</span>
              </div>
              <p className="text-sm text-primary/75 max-w-xl leading-relaxed">
                Explore the other flagship projects, or review the full engineering
                work and experience timeline.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold bg-primary text-secondary hover:opacity-90 transition-opacity"
              >
                <span>All Work</span>
                <FaArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
              <Link
                href="/experience"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border border-primary/30 text-primary hover:bg-primary hover:text-secondary transition-all"
              >
                <span>Experience</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default CaseStudyPage;
