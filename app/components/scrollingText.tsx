"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { FaGithub } from "react-icons/fa";

// 5 pilar fokus Software Engineering & Application Security
const texts = [
  "Architecting robust backend services & resilient fullstack applications with security-first design.",
  "Bridging modern software development with Application Security (AppSec) to harden systems across the SDLC.",
  "Engineering scalable APIs, high-throughput microservices, and modern web architectures with TypeScript and Node.js.",
  "Defending systems against OWASP Top 10 vulnerabilities through threat modeling, security audits, and defensive programming.",
  "Deeply committed to system reliability, vulnerability research, and building dependable digital infrastructure."
];

// Komponen utama
const ScrollingText = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollX, setScrollX] = useState(24);
  const [rotateDeg, setRotateDeg] = useState(0);

  const handleInView = (index: number, inView: boolean) => {
    if (inView) setActiveIndex(index);
  };

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPos = window.scrollY;
          const maxScroll = Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
          );
          const scrollFraction = Math.min(1, Math.max(0, scrollPos / maxScroll));
          setScrollX(24 - scrollFraction * 24);
          setRotateDeg(scrollFraction * 10);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-espresso-band text-secondary py-24 md:py-32">
      {/* Subtle dark architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-espresso-grid"
      />

      <div className="relative z-10 w-full flex flex-col md:flex-row md:items-center justify-between gap-16 mx-auto max-w-6xl px-6 md:px-12">
        {/* Bagian Kiri: Manifesto Focus */}
        <div className="md:w-8/12 w-full text-left space-y-10 md:space-y-14">
          <div className="inline-block">
            <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-secondary/65 mb-2.5 font-outfit">
              Core Engineering Philosophy
            </h2>
            <div className="h-px w-20 bg-secondary/35" />
          </div>
          {texts.map((text, index) => (
            <InViewText
              key={index}
              index={index}
              activeIndex={activeIndex}
              handleInView={handleInView}
              text={text}
            />
          ))}
        </div>

        {/* Bagian Kanan: Tactile Espresso GitHub Tile */}
        <div className="md:w-4/12 flex flex-col justify-center items-center">
          <motion.div
            className="text-7xl md:text-8xl text-secondary/85 hover:text-secondary transition-all duration-200 p-7 rounded-3xl bg-[#2B1A1D] border border-secondary/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_44px_-16px_rgba(0,0,0,0.6)] hover:border-secondary/30"
            style={{
              transform: `translateX(${scrollX}px) rotate(${rotateDeg}deg)`,
              transition: "transform 0.2s ease-out, border-color 0.2s ease",
            }}
          >
            <a
              href="https://github.com/faridfirdaus-fred"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Farid Firdaus on GitHub"
              className="block text-current focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-2xl"
            >
              <FaGithub />
            </a>
          </motion.div>
          <p className="mt-5 text-xs tracking-[0.16em] uppercase text-secondary/70 font-semibold font-outfit">
            Explore Code on GitHub
          </p>
        </div>
      </div>
    </section>
  );
};

// Komponen untuk setiap teks
interface InViewTextProps {
  index: number;
  activeIndex: number;
  handleInView: (index: number, inView: boolean) => void;
  text: string;
}

const InViewText = ({
  index,
  activeIndex,
  handleInView,
  text,
}: InViewTextProps) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { amount: 0.5 });

  useEffect(() => {
    handleInView(index, inView);
  }, [inView, index, handleInView]);

  const animateState =
    activeIndex === index
      ? "visible"
      : activeIndex > index
      ? "inactive"
      : "hidden";

  return (
    <motion.p
      ref={ref}
      initial="hidden"
      animate={animateState}
      variants={{
        hidden: { opacity: 0.25, y: 12 },
        visible: { opacity: 1, y: 0 },
        inactive: { opacity: 0.5, y: 0 },
      }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight font-outfit text-secondary leading-snug"
    >
      {text}
    </motion.p>
  );
};

export default ScrollingText;
