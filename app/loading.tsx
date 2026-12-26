import { Skeleton } from "./components/skeleton";

export default function HomeLoading() {
  return (
    <main id="main-content" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading page content</span>
      <section className="w-full border-b border-primary/15">
        <div className="w-full max-w-6xl mx-auto px-6 md:px-12 pt-32 md:pt-36 pb-16 grid grid-cols-1 md:grid-cols-5 gap-12">
          <div className="md:col-span-3 space-y-5">
            <Skeleton className="h-4 w-72" />
            <Skeleton className="h-3 w-80" />
            <Skeleton className="h-12 w-full max-w-xl" />
            <Skeleton className="h-12 w-4/5 max-w-lg" />
            <div className="space-y-2.5 pt-2">
              <Skeleton className="h-4 w-full max-w-lg" />
              <Skeleton className="h-4 w-full max-w-md" />
              <Skeleton className="h-4 w-3/4 max-w-sm" />
            </div>
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-11 w-36 rounded-full" />
              <Skeleton className="h-11 w-40 rounded-full" />
            </div>
          </div>
          <div className="md:col-span-2 flex justify-center">
            <Skeleton className="w-64 h-64 sm:w-72 sm:h-72 rounded-xl" />
          </div>
        </div>
      </section>
    </main>
  );
}
