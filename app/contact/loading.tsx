import { Skeleton, SkeletonPage } from "../components/skeleton";

export default function ContactLoading() {
  return (
    <SkeletonPage>
      <div className="mb-10 pb-8 border-b border-primary/15 space-y-4">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-11 w-full max-w-xl" />
        <Skeleton className="h-4 w-full max-w-xl" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl surface-paper p-6 sm:p-8 space-y-4">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-20 w-full rounded-xl" />
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-4 w-4/5" />
            ))}
          </div>
          <div className="rounded-xl surface-paper p-6 sm:p-8 space-y-4">
            <Skeleton className="h-5 w-40" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <Skeleton key={index} className="h-11 w-full rounded-lg" />
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-xl surface-paper p-6 sm:p-8 md:p-10 space-y-5">
            <Skeleton className="h-7 w-56" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-11 w-full rounded-lg" />
            <Skeleton className="h-11 w-full rounded-lg" />
            <Skeleton className="h-32 w-full rounded-lg" />
            <Skeleton className="h-12 w-full rounded-full" />
          </div>
        </div>
      </div>
    </SkeletonPage>
  );
}
