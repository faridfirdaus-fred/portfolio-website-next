import Link from "next/link";
import Hero from "./components/hero";
import FeaturedWork from "./components/featuredWork";
import Capabilities from "./components/capabilities";
import ProfessionalFeature from "./components/professionalFeature";
import Button from "./components/button";
import { siteConfig } from "@/data/profile";

export default function Home() {
  return (
    <main id="main-content" className="relative">
      <Hero />
      <FeaturedWork />
      <Capabilities />
      <ProfessionalFeature />

      <section className="bg-espresso-band text-secondary">
        <div className="w-full max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-secondary/60 font-outfit mb-3">
              Let&apos;s Work Together
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-outfit text-secondary">
              Need a product that feels fast and stays secure?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-secondary/75 leading-relaxed">
              {siteConfig.availability.roles}. {siteConfig.availability.workMode}.
              Send a short brief or download the CV for the full timeline.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button href={siteConfig.cv.en} variant="secondary" download="farid_firdaus_cv_english.pdf">
              Download CV (EN)
            </Button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center font-semibold rounded-full px-5 py-2.5 text-base tracking-wide border border-secondary/40 text-secondary hover:bg-secondary hover:text-primary transition-all duration-150"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
