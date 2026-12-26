"use client";

import Link from "next/link";
import { FaLinkedin, FaGithub, FaEnvelope, FaInstagram } from "react-icons/fa";
import { FaXTwitter, FaThreads } from "react-icons/fa6";
import { siteConfig } from "@/data/profile";

const Footer: React.FC = () => {
  return (
    <footer className="bg-espresso-band py-16 text-secondary/90">
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* First Section */}
          <div className="flex flex-col items-start">
            <h4 className="font-semibold text-lg mb-3 text-secondary tracking-wide font-outfit">
              {siteConfig.name}
            </h4>
            <ul className="space-y-1.5 text-sm opacity-80">
              <li>Software Engineer &amp; AppSec</li>
              <li>{siteConfig.location}</li>
              <li>{siteConfig.availability.roles}</li>
              <li>{siteConfig.availability.workMode}</li>
            </ul>
          </div>

          {/* Second Section */}
          <div className="flex flex-col items-start">
            <h4 className="font-semibold text-lg mb-3 text-secondary tracking-wide font-outfit">
              Connect
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 hover:text-white transition-colors opacity-80 hover:opacity-100"
                >
                  <FaEnvelope className="w-4 h-4 shrink-0" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors opacity-80 hover:opacity-100"
                >
                  <FaGithub className="w-4 h-4 shrink-0" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors opacity-80 hover:opacity-100"
                >
                  <FaLinkedin className="w-4 h-4 shrink-0" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors opacity-80 hover:opacity-100"
                >
                  <FaXTwitter className="w-4 h-4 shrink-0" />
                  <span>X (@freddem4rco)</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors opacity-80 hover:opacity-100"
                >
                  <FaInstagram className="w-4 h-4 shrink-0" />
                  <span>Instagram (@rid.fir)</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors opacity-80 hover:opacity-100"
                >
                  <FaThreads className="w-4 h-4 shrink-0" />
                  <span>Threads (@rid.fir)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Third Section */}
          <div className="flex flex-col items-start">
            <h4 className="font-semibold text-lg mb-3 text-secondary tracking-wide font-outfit">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="opacity-80 hover:opacity-100 transition-opacity">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="opacity-80 hover:opacity-100 transition-opacity">
                  Work &amp; Projects
                </Link>
              </li>
              <li>
                <Link href="/experience" className="opacity-80 hover:opacity-100 transition-opacity">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/about" className="opacity-80 hover:opacity-100 transition-opacity">
                  About
                </Link>
              </li>
              <li>
                <Link href="/notes" className="opacity-80 hover:opacity-100 transition-opacity">
                  Engineering Notes
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-80 hover:opacity-100 transition-opacity">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-secondary/10 text-center flex flex-col sm:flex-row justify-between items-center text-xs opacity-70 gap-2">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Built with Next.js, TypeScript, and Tailwind CSS. Privacy-friendly analytics.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
