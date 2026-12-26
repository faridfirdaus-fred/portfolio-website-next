import type { Metadata, Viewport } from "next";
import { Roboto, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import AnalyticsProvider from "./components/analytics";
import { siteConfig } from "@/data/profile";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const siteUrl = siteConfig.siteUrl;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F4F3EF",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Farid Firdaus | Software Engineer & Application Security",
    template: "%s | Farid Firdaus",
  },
  description:
    "Portfolio of Farid Firdaus, fullstack Software Engineer & Application Security practitioner. Polished, accessible frontends backed by secure APIs, multi-tenant systems, and production-ready delivery.",
  keywords: [
    "Farid Firdaus",
    "Software Engineer",
    "Application Security",
    "AppSec",
    "Fullstack Engineer",
    "Frontend Engineer",
    "Backend Engineer",
    "Fullstack Developer",
    "Cretivite",
    "TemuTix",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "OWASP",
    "faridfred",
    "Farid Fred",
  ],
  authors: [{ name: "Farid Firdaus", url: siteConfig.socials.github }],
  creator: "Farid Firdaus",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Farid Firdaus | Software Engineer & Application Security",
    description:
      "Polished, accessible frontends, secure multi-tenant backends, and reliable delivery. Fullstack software engineer focused on frontend, backend, and application security.",
    siteName: "Farid Firdaus Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Farid Firdaus | Software Engineer & Application Security",
    description:
      "Polished, accessible frontends, secure multi-tenant backends, and reliable delivery. Fullstack software engineer focused on frontend, backend, and application security.",
    creator: "@freddem4rco",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: "/apple-icon.png",
  },
  alternates: {
    canonical: siteUrl,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Farid Firdaus",
  alternateName: ["faridfred", "Farid Fred", "freddem4rco"],
  jobTitle: "Software Engineer & Application Security Practitioner",
  email: `mailto:${siteConfig.email}`,
  url: siteUrl,
  worksFor: {
    "@type": "Organization",
    name: "Cretivite",
    url: "https://cretivite.com",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Siliwangi",
  },
  sameAs: [
    siteConfig.socials.github,
    siteConfig.socials.linkedin,
    siteConfig.socials.x,
    siteConfig.socials.instagram,
    siteConfig.socials.threads,
  ],
  knowsAbout: [
    "Software Engineering",
    "Application Security (AppSec)",
    "Backend Engineering",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "OWASP Security Guidelines",
    "Accessibility",
    "Distributed Systems",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className={`${roboto.variable} ${outfit.variable} antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-primary focus:text-secondary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        {children}
        <Footer />
        <AnalyticsProvider />
      </body>
    </html>
  );
}
