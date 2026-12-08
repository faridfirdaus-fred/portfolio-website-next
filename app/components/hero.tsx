"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import Button from "./button";

const Hero = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden border-b border-primary/10"
    >
      {/* Subtle architectural hairline grid with radial fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-80"
      />

      <div className="relative z-10 w-full min-h-[90vh] md:min-h-screen pt-24 pb-16 flex flex-col md:flex-row items-center justify-center mx-auto max-w-6xl px-6 md:px-12 gap-12 md:gap-10">
        {/* Left intro column */}
        <motion.div
          className="w-full md:w-3/5 flex flex-col items-start text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full surface-well text-xs font-semibold tracking-wider uppercase text-primary/90 mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-700" />
            </span>
            <span>Available for Roles &amp; AppSec Research</span>
          </div>

          <p className="text-xl md:text-2xl font-bold text-primary/70 font-outfit">
            Hi, I am
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mt-1 font-outfit text-primary">
            Farid Firdaus
          </h1>
          <p className="mt-2.5 text-lg sm:text-xl md:text-2xl font-semibold text-primary/90">
            Software Engineer | Application Security
          </p>
          <p className="mt-4 text-base md:text-lg font-normal leading-relaxed text-primary/80 max-w-xl">
            Focusing on robust backend engineering, resilient fullstack systems, and web application security (AppSec). Engineering dependable digital infrastructure with defensive security and OWASP principles baked in.
          </p>

          <div className="w-full max-w-xl border-t border-primary/15 my-6" />

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <Button href="/contact" variant="primary">
              Get in Touch
            </Button>
            <Button
              href="/cv/farid_firdaus_cv_english.pdf"
              variant="secondary"
              download="farid_firdaus_cv_english.pdf"
            >
              CV (EN)
            </Button>
            <Button
              href="/cv/farid_firdaus_cv_indonesia.pdf"
              variant="secondary"
              download="farid_firdaus_cv_indonesia.pdf"
            >
              CV (ID)
            </Button>
          </div>
        </motion.div>

        {/* Right portrait column — Tactile Archival Paper Mat */}
        <motion.div
          className="w-full md:w-2/5 flex justify-center items-center relative"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80">
            {/* Recessed architectural offset backing sheet */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl surface-well"
            />

            {/* Precision hairline corner registration ticks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 -left-2.5 w-4 h-4 border-t border-l border-primary/40"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 -right-2.5 w-4 h-4 border-t border-r border-primary/40"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -left-2.5 w-4 h-4 border-b border-l border-primary/40"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -right-5 w-4 h-4 border-b border-r border-primary/40"
            />

            {/* Elevated paper mat framing the portrait */}
            <div className="relative z-10 w-full h-full rounded-3xl p-2 surface-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_18px_40px_-18px_rgba(32,19,21,0.34)]">
              <div className="relative w-full h-full rounded-[1.1rem] overflow-hidden border border-primary/15 bg-surface-recessed">
                <Image
                  src="/faridhero.webp"
                  alt="Farid Firdaus | Software Engineer & Application Security"
                  fill
                  priority
                  sizes="(max-width: 768px) 256px, 320px"
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
