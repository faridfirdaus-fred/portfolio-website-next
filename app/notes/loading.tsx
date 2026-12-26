import { Skeleton, SkeletonPage } from "../components/skeleton";

export default function NotesLoading() {
  return (
    <SkeletonPage>
      <div className="mb-10 pb-8 border-b border-primary/15 space-y-4">
        <Skeleton className="h-3 w-36" />
        <Skeleton className="h-11 w-full max-w-2xl" />
        <Skeleton className="h-4 w-full max-w-xl" />
      </div>

      <div className="border-t border-primary/15 divide-y divide-primary/15">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-7"
          >
            <div className="md:col-span-3 space-y-2">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-3 w-20" />
            </div>
            <div className="md:col-span-6 space-y-3">
              <Skeleton className="h-6 w-5/6" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <div className="md:col-span-3 space-y-3">
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
        ))}
      </div>
    </SkeletonPage>
  );
}
