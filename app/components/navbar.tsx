"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes, FaDownload } from "react-icons/fa";
import { siteConfig } from "@/data/profile";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [menuOriginX, setMenuOriginX] = useState(0);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const toggleSidebar = () => {
    if (!isOpen) {
      const rect = menuToggleRef.current?.getBoundingClientRect();
      setMenuOriginX(rect ? rect.left + rect.width / 2 : window.innerWidth - 24);
    }
    setIsOpen((open) => !open);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolling(window.scrollY > 30);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClasses = scrolling
    ? "bg-primary text-secondary shadow-[0_8px_24px_-14px_rgba(23,27,31,0.45)] border-b border-primary/20"
    : "bg-secondary/85 text-primary backdrop-blur-md border-b border-primary/12";

  return (
    <nav
      className={`${navClasses} fixed w-full z-50 top-0 transition-all duration-200 ease-in-out`}
    >
      {/* Mobile Bar */}
      <div className="flex items-center justify-between px-6 py-4 md:hidden">
        <Link
          href="/"
          className="font-outfit font-bold text-base tracking-tight"
          onClick={() => setIsOpen(false)}
        >
          {siteConfig.name}
        </Link>
        <button
          ref={menuToggleRef}
          onClick={toggleSidebar}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="p-2 rounded-lg border border-current/20 focus:outline-none focus:ring-2 focus:ring-current"
        >
          {isOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer — scales from the menu toggle origin */}
      {isOpen && (
        <div
          id="mobile-menu"
          style={{ transformOrigin: `${menuOriginX}px 0px` }}
          className="origin-menu-panel md:hidden bg-primary text-secondary border-t border-secondary/10 px-6 py-4 space-y-2"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className={`group block py-2 text-lg tracking-wide transition-colors duration-200 ${
                  active
                    ? "text-secondary font-semibold"
                    : "text-secondary/60 font-medium hover:text-secondary"
                }`}
              >
                <span className="relative inline-block pb-1">
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-current origin-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
              </Link>
            );
          })}
          <a
            href={siteConfig.cv.en}
            download="farid_firdaus_cv_english.pdf"
            onClick={() => setIsOpen(false)}
            className="mt-3 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold bg-secondary text-primary"
          >
            <FaDownload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>
      )}

      {/* Desktop Navbar */}
      <div className="hidden md:flex items-center w-full py-5">
        <div className="flex items-center justify-between w-full max-w-6xl mx-auto px-6 md:px-12">
          {/* Brand */}
          <Link
            href="/"
            className="font-bold text-lg font-outfit tracking-tight hover:opacity-80 transition-opacity"
          >
            {siteConfig.name}
          </Link>

          {/* Nav links + CTA */}
          <div className="flex items-center gap-7">
            <div className="flex items-center gap-7 text-sm font-semibold tracking-wide">
              {navItems.map((item) => {
                const active = isActive(item.href);
                const linkClass = active
                  ? scrolling
                    ? "text-secondary"
                    : "text-primary"
                  : scrolling
                  ? "text-secondary/60 hover:text-secondary"
                  : "text-primary/70 hover:text-primary";

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative py-1 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-current rounded-sm ${linkClass}`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-current origin-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            <a
              href={siteConfig.cv.en}
              download="farid_firdaus_cv_english.pdf"
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-current ${
                scrolling
                  ? "bg-secondary text-primary hover:opacity-90"
                  : "bg-primary text-secondary hover:opacity-90"
              }`}
            >
              <FaDownload className="w-3 h-3" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
