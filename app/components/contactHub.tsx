"use client";

import React, { useState } from "react";
import {
  FaCopy,
  FaCheck,
  FaMapMarkerAlt,
  FaClock,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaReddit,
  FaChevronDown,
  FaEnvelope,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import ContactForm from "./contactForm";

const faqs = [
  {
    question: "What types of roles or engagements are you open to?",
    answer:
      "I am open to full-time Software Engineering and Application Security (AppSec) roles, contract backend or full-stack architecture engagements, and focused security reviews or technical consultations.",
  },
  {
    question: "Are you available for remote or hybrid collaboration?",
    answer:
      "Yes. I work comfortably in asynchronous and remote workflows across international time zones (based in UTC+7), and am also open to hybrid or on-site arrangements in Indonesia.",
  },
  {
    question: "What details help you respond fastest to a project inquiry?",
    answer:
      "Sharing a brief overview of the scope, target timeline, tech stack, and whether the focus is product engineering or security review helps me respond with concrete next steps right away.",
  },
  {
    question: "How can we collaborate on open source or security research?",
    answer:
      "Reach out via email or the form above with the repository, research topic, or responsible disclosure context. I welcome technical peer reviews, joint AppSec research, and open-source initiatives.",
  },
];

const ContactHub: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const email = "faridfirdaus.mail@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-6 md:px-12 py-8">
      {/* Page Header */}
      <div className="text-left mb-10 pb-8 border-b border-primary/15">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full surface-well text-xs font-semibold tracking-wider uppercase text-primary/90 mb-4">
          <FaEnvelope className="w-3 h-3 text-primary" />
          <span>Get In Touch</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-outfit text-primary">
          Let&apos;s Build Something Resilient
        </h1>
        <p className="mt-3 text-base sm:text-lg text-primary/80 max-w-2xl font-normal leading-relaxed">
          Open for full-time software engineering roles, application security research, contract architecture, and technical collaborations.
        </p>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left Column: Direct Info & Social Grid (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Quick Contact Card */}
          <div className="rounded-3xl surface-paper p-6 sm:p-8">
            <h2 className="text-xl font-bold tracking-tight font-outfit text-primary mb-4">
              Direct Contact
            </h2>

            {/* Email Box with One-Click Copy */}
            <div className="p-4 rounded-2xl surface-well mb-5">
              <span className="block text-xs uppercase tracking-wider font-bold text-primary/65 mb-1 font-outfit">
                Primary Email
              </span>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${email}`}
                  className="font-mono text-sm sm:text-base font-semibold text-primary truncate hover:underline"
                >
                  {email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-xl bg-[#F6F4F0] border border-primary/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(32,19,21,0.06)] hover:bg-primary hover:text-secondary transition-all cursor-pointer shrink-0"
                >
                  {copied ? (
                    <FaCheck className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <FaCopy className="w-4 h-4" />
                  )}
                </button>
              </div>
              {copied && (
                <span className="text-xs text-emerald-700 font-semibold mt-1 block">
                  Email copied to clipboard!
                </span>
              )}
            </div>

            {/* Location & Timezone Details */}
            <div className="space-y-3 text-sm opacity-85">
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="w-4 h-4 text-primary shrink-0" />
                <span>Ciamis, West Java, Indonesia (UTC+7)</span>
              </div>
              <div className="flex items-center gap-3">
                <FaClock className="w-4 h-4 text-primary shrink-0" />
                <span>Typical response time: within 24 hours</span>
              </div>
            </div>

            {/* Status Indicator */}
            <div className="mt-6 pt-5 border-t border-primary/15 flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-600"></span>
              </span>
              <span className="text-xs font-semibold text-primary/90">
                Active for Opportunities &amp; AppSec Projects
              </span>
            </div>
          </div>

          {/* Social Profiles Grid */}
          <div className="rounded-3xl surface-paper p-6 sm:p-8">
            <h3 className="text-lg font-bold tracking-tight font-outfit text-primary mb-4">
              Verified Profiles
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm font-semibold">
              <a
                href="https://github.com/faridfirdaus-fred"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F6F4F0] border border-primary/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(32,19,21,0.05)] hover:bg-primary hover:text-secondary hover:border-primary transition-all"
              >
                <FaGithub className="w-4 h-4 shrink-0" />
                <span className="truncate">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/farid-firdaus/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F6F4F0] border border-primary/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(32,19,21,0.05)] hover:bg-primary hover:text-secondary hover:border-primary transition-all"
              >
                <FaLinkedin className="w-4 h-4 shrink-0" />
                <span className="truncate">LinkedIn</span>
              </a>
              <a
                href="https://x.com/freddem4rco"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F6F4F0] border border-primary/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(32,19,21,0.05)] hover:bg-primary hover:text-secondary hover:border-primary transition-all"
              >
                <FaXTwitter className="w-4 h-4 shrink-0" />
                <span className="truncate">@freddem4rco</span>
              </a>
              <a
                href="https://www.instagram.com/rid.fir"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F6F4F0] border border-primary/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(32,19,21,0.05)] hover:bg-primary hover:text-secondary hover:border-primary transition-all"
              >
                <FaInstagram className="w-4 h-4 shrink-0" />
                <span className="truncate">@rid.fir</span>
              </a>
              <a
                href="https://www.facebook.com/farid.forster.5"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F6F4F0] border border-primary/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(32,19,21,0.05)] hover:bg-primary hover:text-secondary hover:border-primary transition-all"
              >
                <FaFacebook className="w-4 h-4 shrink-0" />
                <span className="truncate">Farid Fred</span>
              </a>
              <a
                href="https://www.reddit.com/user/Miserable-Yard4496/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F6F4F0] border border-primary/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(32,19,21,0.05)] hover:bg-primary hover:text-secondary hover:border-primary transition-all"
              >
                <FaReddit className="w-4 h-4 shrink-0" />
                <span className="truncate">Reddit</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form (7 Cols) */}
        <div className="lg:col-span-7 flex">
          <ContactForm />
        </div>
      </div>

      {/* Accordion FAQ Section — Aligned 5:7 Grid */}
      <section
        aria-labelledby="contact-faq-heading"
        className="mt-16 pt-12 border-t border-primary/20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        <div className="lg:col-span-5 lg:sticky lg:top-28 text-left">
          <span className="inline-block text-xs font-bold uppercase tracking-wider opacity-60 font-outfit mb-2">
            Before You Reach Out
          </span>
          <h2
            id="contact-faq-heading"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight font-outfit text-primary"
          >
            Frequently Discussed
          </h2>
          <p className="text-sm opacity-75 mt-2 leading-relaxed font-normal max-w-md">
            Quick answers on availability, engagement scope, and how to get the fastest response.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            const panelId = `contact-faq-panel-${index}`;
            return (
              <div
                key={index}
                className="rounded-2xl surface-paper overflow-hidden transition-all"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-base font-outfit text-primary cursor-pointer hover:bg-primary/[0.03] transition-colors"
                >
                  <span>{faq.question}</span>
                  <FaChevronDown
                    className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 pb-4 pt-3 text-sm sm:text-[15px] text-primary/85 leading-relaxed font-normal border-t border-primary/10"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default ContactHub;