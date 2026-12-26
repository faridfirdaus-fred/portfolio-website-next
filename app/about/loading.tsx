import { Skeleton, SkeletonPage } from "../components/skeleton";

export default function AboutLoading() {
  return (
    <SkeletonPage>
      <div className="mb-10 pb-8 border-b border-primary/15 space-y-4">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-11 w-full max-w-xl" />
        <Skeleton className="h-4 w-full max-w-xl" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        <div className="lg:col-span-7 space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <div className="lg:col-span-5 rounded-xl surface-paper p-6 sm:p-8 space-y-4">
          <Skeleton className="h-6 w-36" />
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="space-y-1.5">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <Skeleton className="h-3 w-36" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-8">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="border-t border-primary/15 pt-5 space-y-3">
              <Skeleton className="h-3 w-8" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </SkeletonPage>
  );
}
