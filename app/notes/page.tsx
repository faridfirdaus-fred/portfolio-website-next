import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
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
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/70 font-outfit mb-3">
            Engineering Notes
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-outfit text-primary">
            Notes from building &amp; hardening systems
          </h1>
          <p className="mt-3 text-base sm:text-lg text-primary/80 max-w-2xl font-normal leading-relaxed">
            Short write-ups on decisions that were easy to get wrong: check-in
            idempotency, tenant isolation, and inventory that has to survive
            real money.
          </p>
        </div>

        <div className="border-t border-primary/15 divide-y divide-primary/15">
          {engineeringNotes.map((note, index) => (
            <article
              key={note.slug}
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-7"
            >
              <div className="md:col-span-3 space-y-2">
                <span className="block text-[11px] font-mono font-bold uppercase tracking-wider text-primary/70">
                  {String(index + 1).padStart(2, "0")} / {note.category}
                </span>
                <span className="block text-[11px] font-mono text-primary/70">
                  {note.readingTime}
                </span>
              </div>

              <div className="md:col-span-6">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug font-outfit text-primary mb-2">
                  <Link
                    href={`/notes/${note.slug}`}
                    className="hover:underline underline-offset-4 decoration-primary/40"
                  >
                    {note.title}
                  </Link>
                </h2>
                <p className="text-sm text-primary/80 leading-relaxed">
                  {note.summary}
                </p>
              </div>

              <div className="md:col-span-3 flex flex-col items-start md:items-end gap-3">
                <p className="text-[11px] font-mono text-primary/70 leading-relaxed md:text-right">
                  {note.stack.join(", ")}
                </p>
                <Link
                  href={`/notes/${note.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-70 transition-opacity"
                  aria-label={`Read note: ${note.title}`}
                >
                  <span>Read note</span>
                  <FaArrowRight
                    className="w-3 h-3 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
