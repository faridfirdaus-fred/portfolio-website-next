import React from "react";

export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-lg bg-primary/[0.07] motion-safe:animate-pulse ${className}`}
    />
  );
}

export function SkeletonPage({ children }: { children: React.ReactNode }) {
  return (
    <main
      id="main-content"
      aria-busy="true"
      aria-live="polite"
      className="min-h-screen pt-24 pb-20"
    >
      <span className="sr-only">Loading page content</span>
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 py-8">{children}</div>
    </main>
  );
}

export function SkeletonEyebrow({ className = "" }: { className?: string }) {
  return <Skeleton className={`h-3 w-28 ${className}`} />;
}
