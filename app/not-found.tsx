import Link from "next/link";

const quickLinks = [
  { href: "/work", label: "Work & Case Studies" },
  { href: "/experience", label: "Experience" },
  { href: "/notes", label: "Engineering Notes" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-[75vh] flex flex-col items-center justify-center px-6 text-center pt-24 pb-16"
    >
      <span className="text-xs uppercase tracking-widest font-bold opacity-60 mb-2 font-outfit">
        404 | Routing Error
      </span>
      <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight font-outfit text-primary mb-3">
        Page Not Found
      </h1>
      <p className="text-base opacity-75 max-w-md mb-7 leading-relaxed">
        The requested page does not exist on this portfolio. Try one of the
        sections below or return home.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
        <Link
          href="/"
          className="inline-flex items-center justify-center font-semibold rounded-full px-5 py-2.5 text-sm bg-primary text-secondary hover:opacity-90 transition-opacity"
        >
          Return to Home
        </Link>
        <Link
          href="/work"
          className="inline-flex items-center justify-center font-semibold rounded-full px-5 py-2.5 text-sm border border-primary/30 text-primary hover:bg-primary hover:text-secondary transition-all"
        >
          View Work
        </Link>
      </div>
      <nav aria-label="Helpful links" className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-semibold text-primary/65">
        {quickLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="underline underline-offset-4 hover:text-primary transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
