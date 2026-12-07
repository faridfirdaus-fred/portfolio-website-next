import type { Metadata } from "next";
import WorkSection from "../components/workSection";

export const metadata: Metadata = {
  title: "Work & Projects | Farid Firdaus",
  description:
    "Explore fullstack software engineering, multi-tenant cloud platforms, systems programming, and application security projects built by Farid Firdaus.",
};

export default function WorkPage() {
  return (
    <main className="min-h-screen pt-24 pb-20">
      <WorkSection />
    </main>
  );
}
