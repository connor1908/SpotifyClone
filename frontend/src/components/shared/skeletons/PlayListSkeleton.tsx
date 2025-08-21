import { Skeleton } from "../../ui/skeleton";

function PlayListSkeleton() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton className="w-12 h-12 rounded-md bg-zinc-800" />

      <div className="flex-1 hidden min-w-0 space-y-2 md:block">
        <Skeleton className="w-3/4 h-4 rounded bg-zinc-800" />
        <Skeleton className="w-1/2 h-3 rounded bg-zinc-800" />
      </div>
    </div>
  );
}

function PlayListSkeletonList() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 6 }).map((_, index) => (
        <PlayListSkeleton key={index} />
      ))}
    </div>
  );
}

export default PlayListSkeletonList;
