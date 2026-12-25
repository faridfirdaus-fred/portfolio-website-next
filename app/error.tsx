"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="min-h-[75vh] flex flex-col items-center justify-center px-6 text-center pt-24 pb-16"
    >
      <span className="text-xs uppercase tracking-widest font-bold opacity-60 mb-2 font-outfit">
        Unexpected Error
      </span>
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-outfit text-primary mb-3">
        Something went wrong
      </h1>
      <p className="text-base opacity-75 max-w-md mb-7 leading-relaxed">
        This page hit an unexpected error. You can retry the request or head
        back to the homepage.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center font-semibold rounded-full px-5 py-2.5 text-sm bg-primary text-secondary hover:opacity-90 transition-opacity cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center font-semibold rounded-full px-5 py-2.5 text-sm border border-primary/30 text-primary hover:bg-primary hover:text-secondary transition-all"
        >
          Return to Home
        </Link>
      </div>
    </main>
  );
}
