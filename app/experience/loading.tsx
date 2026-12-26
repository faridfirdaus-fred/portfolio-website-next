import { Skeleton, SkeletonPage } from "../components/skeleton";

export default function ExperienceLoading() {
  return (
    <SkeletonPage>
      <div className="mb-10 pb-8 border-b border-primary/15 space-y-4">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-11 w-full max-w-md" />
        <Skeleton className="h-4 w-full max-w-xl" />
      </div>

      <div className="mb-16 space-y-10">
        <Skeleton className="h-3 w-44" />
        {Array.from({ length: 2 }).map((_, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-primary/15 pt-8"
          >
            <div className="md:col-span-4 space-y-3">
              <Skeleton className="h-7 w-4/5" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-2/3" />
            </div>
            <div className="md:col-span-8 space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <div className="flex flex-wrap gap-1.5 pt-2">
                {Array.from({ length: 6 }).map((__, tagIndex) => (
                  <Skeleton key={tagIndex} className="h-6 w-20" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <Skeleton className="h-3 w-52" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="border-t border-primary/15 pt-5 space-y-3">
              <Skeleton className="h-3 w-28" />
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
