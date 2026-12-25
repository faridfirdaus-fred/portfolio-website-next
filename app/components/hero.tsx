"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import Button from "./button";
import { heroStats, siteConfig } from "@/data/profile";

const Hero = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const shouldReduceMotion = useReducedMotion();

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
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={
            shouldReduceMotion
              ? undefined
              : isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 20 }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full surface-well text-xs font-semibold tracking-wider uppercase text-primary/90 mb-5">
            <span>Open to full-time &amp; contract roles · Remote (UTC+7)</span>
          </div>

          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.18em] text-primary/60 font-outfit mb-3">
            Farid Firdaus · Software Engineer &amp; Application Security
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mt-1 font-outfit text-primary max-w-2xl">
            I build backend &amp; security systems that protect revenue.
          </h1>
          <p className="mt-4 text-base md:text-lg font-normal leading-relaxed text-primary/80 max-w-xl">
            Software engineer with hands-on experience building
            multi-tenant ticketing, cloud platforms, and an early-stage live
            SaaS product. I harden systems across data, access control, and
            delivery so they stay reliable when business depends on them.
          </p>

          {/* Proof stats */}
          <div className="w-full max-w-xl grid grid-cols-3 gap-3 mt-7 pt-6 border-t border-primary/15">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-extrabold tracking-tight font-outfit text-primary">
                  {stat.value}
                </div>
                <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wide text-primary/65 mt-1 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 mt-7">
            <Button
              href={siteConfig.cv.en}
              variant="primary"
              download="farid_firdaus_cv_english.pdf"
            >
              Download CV
            </Button>
            <Button href="/work" variant="secondary">
              View Selected Work
            </Button>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary/80 hover:text-primary transition-colors"
            >
              <span>Get in touch</span>
              <FaArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        {/* Right portrait column — Tactile Archival Paper Mat */}
        <motion.div
          className="w-full md:w-2/5 flex justify-center items-center relative"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={
            shouldReduceMotion
              ? undefined
              : isInView
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.96 }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: 0.08 }
          }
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
