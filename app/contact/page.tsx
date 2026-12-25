import type { Metadata } from "next";
import ContactHub from "../components/contactHub";

export const metadata: Metadata = {
  title: "Contact & Connect | Farid Firdaus",
  description:
    "Contact Farid Firdaus for full-time or contract software engineering roles, backend architecture, application security reviews, or technical collaboration.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="min-h-screen pt-24 pb-20">
      <ContactHub />
    </main>
  );
}
