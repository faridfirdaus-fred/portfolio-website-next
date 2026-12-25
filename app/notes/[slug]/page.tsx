import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaPenNib,
} from "react-icons/fa";
import { engineeringNotes, notesBySlug } from "@/data/notes";
import { siteConfig } from "@/data/profile";

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return engineeringNotes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = notesBySlug.get(slug);
  if (!note) {
    return { title: "Note Not Found | Farid Firdaus" };
  }

  return {
    title: `${note.title} | Engineering Notes`,
    description: note.summary,
    authors: [{ name: siteConfig.name, url: siteConfig.siteUrl }],
    openGraph: {
      type: "article",
      title: note.title,
      description: note.summary,
      url: `${siteConfig.siteUrl}/notes/${note.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: note.title,
      description: note.summary,
    },
    alternates: {
      canonical: `${siteConfig.siteUrl}/notes/${note.slug}`,
    },
  };
}

const NotePage = async ({ params }: NotePageProps) => {
  const { slug } = await params;
  const note = notesBySlug.get(slug);
  if (!note) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: note.title,
    description: note.summary,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.siteUrl,
    },
    mainEntityOfPage: `${siteConfig.siteUrl}/notes/${note.slug}`,
    keywords: note.stack.join(", "),
  };

  const otherNotes = engineeringNotes
    .filter((item) => item.slug !== note.slug)
    .slice(0, 2);

  return (
    <main id="main-content" className="min-h-screen pt-24 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="w-full max-w-3xl mx-auto px-6 md:px-12 py-8">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary/70 hover:text-primary transition-colors mb-8"
        >
          <FaArrowLeft className="w-3 h-3" aria-hidden="true" />
          <span>All engineering notes</span>
        </Link>

        <header className="pb-8 mb-8 border-b border-primary/15">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full surface-well text-[11px] font-bold uppercase tracking-wider text-primary/85">
              <FaPenNib className="w-3 h-3" aria-hidden="true" />
              <span>{note.category}</span>
            </span>
            <span className="text-xs font-mono text-primary/60">
              {note.readingTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight font-outfit text-primary">
            {note.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-primary/80 leading-relaxed">
            {note.summary}
          </p>
        </header>

        <div className="space-y-9">
          {note.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight font-outfit text-primary mb-3">
                {section.heading}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-primary/85 leading-relaxed">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 space-y-2 rounded-2xl surface-paper p-5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2.5 text-sm text-primary/85 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-primary/60 shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <section className="mt-12 rounded-2xl surface-paper p-6">
          <h2 className="text-lg font-bold tracking-tight font-outfit text-primary mb-3">
            Key Takeaways
          </h2>
          <ul className="space-y-2.5">
            {note.takeaways.map((takeaway) => (
              <li
                key={takeaway}
                className="flex gap-2.5 text-sm text-primary/85 leading-relaxed"
              >
                <FaCheckCircle
                  className="w-3.5 h-3.5 mt-1 text-primary/70 shrink-0"
                  aria-hidden="true"
                />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {note.stack.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#E2DFDA] text-primary/85 border border-primary/10"
            >
              {item}
            </span>
          ))}
        </div>

        {note.relatedCaseStudySlug && (
          <div className="mt-10 rounded-3xl bg-espresso-band text-secondary p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary/60 font-outfit mb-1.5">
                Related Case Study
              </p>
              <p className="text-lg font-bold font-outfit tracking-tight">
                {note.relatedCaseStudyLabel ?? "Read the full case study"}
              </p>
            </div>
            <Link
              href={`/work/${note.relatedCaseStudySlug}`}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold bg-secondary text-primary hover:opacity-90 transition-opacity shrink-0"
            >
              <span>Open case study</span>
              <FaArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>
        )}

        {otherNotes.length > 0 && (
          <section className="mt-14 pt-8 border-t border-primary/15">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-4">
              More Notes
            </h2>
            <div className="space-y-3">
              {otherNotes.map((item) => (
                <Link
                  key={item.slug}
                  href={`/notes/${item.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl surface-paper surface-paper-interactive p-4 sm:p-5"
                >
                  <span className="text-sm font-semibold text-primary leading-snug">
                    {item.title}
                  </span>
                  <FaArrowRight
                    className="w-3 h-3 text-primary/60 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
};

export default NotePage;
