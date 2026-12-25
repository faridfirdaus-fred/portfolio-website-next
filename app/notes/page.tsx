import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight, FaPenNib } from "react-icons/fa";
import { engineeringNotes } from "@/data/notes";

export const metadata: Metadata = {
  title: "Engineering Notes | Farid Firdaus",
  description:
    "Short technical notes from production and pre-launch work: idempotent check-in, multi-tenant isolation, and ticketing inventory design.",
};

export default function NotesPage() {
  return (
    <main id="main-content" className="min-h-screen pt-24 pb-20">
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 py-8">
        <div className="text-left mb-10 pb-8 border-b border-primary/15">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full surface-well text-xs font-semibold tracking-wider uppercase text-primary/90 mb-4">
            <FaPenNib className="w-3 h-3 text-primary" aria-hidden="true" />
            <span>Engineering Notes</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-outfit text-primary">
            Notes from building &amp; hardening systems
          </h1>
          <p className="mt-3 text-base sm:text-lg text-primary/80 max-w-2xl font-normal leading-relaxed">
            Short write-ups on decisions that were easy to get wrong: check-in
            idempotency, tenant isolation, and inventory that has to survive
            real money.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {engineeringNotes.map((note) => (
            <article
              key={note.slug}
              className="group flex flex-col rounded-2xl surface-paper surface-paper-interactive p-6 hover:-translate-y-1"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E1DED9] text-primary border border-primary/15">
                  {note.category}
                </span>
                <span className="text-[11px] font-mono text-primary/60">
                  {note.readingTime}
                </span>
              </div>

              <h2 className="text-xl font-bold tracking-tight leading-snug font-outfit text-primary mb-2.5">
                {note.title}
              </h2>
              <p className="text-sm text-primary/80 leading-relaxed mb-5">
                {note.summary}
              </p>

              <div className="mt-auto flex flex-wrap gap-1.5 mb-4">
                {note.stack.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#E2DFDA] text-primary/85 border border-primary/10"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <Link
                href={`/notes/${note.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:opacity-70 transition-opacity pt-3.5 border-t border-primary/15"
                aria-label={`Read note: ${note.title}`}
              >
                <span>Read note</span>
                <FaArrowRight
                  className="w-3 h-3 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
