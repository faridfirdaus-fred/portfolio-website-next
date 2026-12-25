import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { capabilities } from "@/data/profile";

const Capabilities = () => {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20 border-t border-primary/15">
      <div className="mb-8">
        <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-2">
          What I Do
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-outfit text-primary max-w-3xl">
          Backend depth, security discipline, and delivery that holds up in production
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {capabilities.map((capability, index) => (
          <article
            key={capability.title}
            className="rounded-2xl surface-paper p-6 flex flex-col"
          >
            <span className="text-xs font-mono font-bold text-primary/50 mb-3">
              0{index + 1}
            </span>
            <h3 className="text-xl font-bold tracking-tight font-outfit text-primary mb-2">
              {capability.title}
            </h3>
            <p className="text-sm text-primary/80 leading-relaxed mb-4">
              {capability.description}
            </p>
            <p className="mt-auto pt-3.5 border-t border-primary/15 text-xs font-semibold text-primary/70">
              {capability.proof}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-70 transition-opacity"
        >
          <span>More about my stack and approach</span>
          <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};

export default Capabilities;
