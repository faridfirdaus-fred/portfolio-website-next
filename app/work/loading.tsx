import { Skeleton, SkeletonPage } from "../components/skeleton";

export default function WorkLoading() {
  return (
    <SkeletonPage>
      <div className="mb-10 pb-8 border-b border-primary/15 space-y-4">
        <Skeleton className="h-3 w-72" />
        <Skeleton className="h-11 w-full max-w-2xl" />
        <Skeleton className="h-4 w-full max-w-xl" />
        <div className="flex flex-wrap gap-2 pt-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-9 w-28 rounded-full" />
          ))}
        </div>
      </div>

      <div className="space-y-16">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
            <div className="space-y-2">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-8 w-64" />
            </div>
            <Skeleton className="h-3 w-56" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl surface-paper p-5 sm:p-6 space-y-4"
              >
                <Skeleton className="w-full aspect-[16/9] rounded-lg" />
                <Skeleton className="h-5 w-44 rounded-full" />
                <Skeleton className="h-6 w-4/5" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5 pt-8 border-t border-primary/15">
            <div className="space-y-2">
              <Skeleton className="h-3 w-40" />
              <Skeleton className="h-8 w-72" />
            </div>
            <Skeleton className="h-3 w-20" />
          </div>
          <div className="border-y border-primary/15 divide-y divide-primary/15">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-6 items-center"
              >
                <Skeleton className="hidden md:block md:col-span-2 aspect-video rounded-lg" />
                <div className="md:col-span-7 space-y-2.5">
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                </div>
                <div className="md:col-span-3 flex md:justify-end gap-2">
                  <Skeleton className="h-8 w-24 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SkeletonPage>
  );
}
