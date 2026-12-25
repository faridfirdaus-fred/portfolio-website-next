import type { Metadata } from "next";
import WorkSection from "../components/workSection";

export const metadata: Metadata = {
  title: "Work & Case Studies | Farid Firdaus",
  description:
    "SaaS platforms, multi-tenant ticketing, cloud platforms, systems engineering, and application security projects built by Farid Firdaus, with in-depth case studies for Cretivite, TemuTix, EGCloud, and Baren plus a wider lab archive.",
};

export default function WorkPage() {
  return (
    <main id="main-content" className="min-h-screen pt-24 pb-20">
      <WorkSection />
    </main>
  );
}
