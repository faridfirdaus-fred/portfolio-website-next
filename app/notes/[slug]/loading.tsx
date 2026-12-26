import { Skeleton } from "../../components/skeleton";

export default function NoteLoading() {
  return (
    <main
      id="main-content"
      aria-busy="true"
      aria-live="polite"
      className="min-h-screen pt-24 pb-20"
    >
      <span className="sr-only">Loading note</span>
      <article className="w-full max-w-3xl mx-auto px-6 md:px-12 py-8">
        <Skeleton className="h-4 w-44 mb-8" />
        <div className="pb-8 mb-8 border-b border-primary/15 space-y-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-3 w-16" />
          </div>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <div className="space-y-8">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="space-y-3">
              <Skeleton className="h-7 w-1/2" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          ))}
        </div>
      </article>
    </main>
  );
}
