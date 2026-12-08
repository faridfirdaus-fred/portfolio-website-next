"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars } from "react-icons/fa";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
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
    ? "bg-primary text-secondary shadow-[inset_0_-1px_0_rgba(229,228,227,0.1),0_10px_28px_-12px_rgba(32,19,21,0.45)] border-b border-primary/20"
    : "bg-[#E5E4E3]/88 text-primary backdrop-blur-md border-b border-primary/12 shadow-[inset_0_-1px_0_rgba(255,255,255,0.5)]";

  return (
    <nav
      className={`${navClasses} fixed w-full z-50 top-0 transition-all duration-200 ease-in-out`}
    >
      {/* Mobile Bar */}
      <div className="flex items-center justify-between px-6 py-4 md:hidden">
        <Link
          href="mailto:faridfirdaus.mail@gmail.com"
          className="font-outfit font-semibold text-sm truncate max-w-[220px]"
        >
          faridfirdaus.mail@gmail.com
        </Link>
        <button
          onClick={toggleSidebar}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          className="p-2 rounded-lg border border-current/20 focus:outline-none focus:ring-2 focus:ring-current"
        >
          <FaBars className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-primary text-secondary border-t border-secondary/10 px-6 py-4 space-y-2">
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
        </div>
      )}

      {/* Desktop Navbar */}
      <div className="hidden md:flex items-center w-full py-5">
        <div className="flex items-center justify-between w-full max-w-6xl mx-auto px-6 md:px-12">
          {/* Email / Brand */}
          <div className="flex items-center">
            <Link
              href="mailto:faridfirdaus.mail@gmail.com"
              className="font-semibold text-lg font-outfit hover:opacity-80 transition-opacity"
            >
              faridfirdaus.mail@gmail.com
            </Link>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-8 text-base font-semibold tracking-wide">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const linkClass = active
                ? scrolling
                  ? "text-secondary"
                  : "text-primary"
                : scrolling
                ? "text-secondary/60 hover:text-secondary"
                : "text-primary/60 hover:text-primary";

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
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
