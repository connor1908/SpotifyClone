import { Skeleton } from "@/components/ui/skeleton";

function SongsGridSkeleton() {
  return (
    <div className="mb-8">
      <Skeleton className="w-48 h-8 mb-4 bg-zinc-800" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="p-4 rounded-md">
            <Skeleton className="mb-4 rounded-md aspect-square bg-zinc-800" />
            <Skeleton className="w-3/4 h-4 mb-2 bg-zinc-800" />
            <Skeleton className="w-1/2 h-4 bg-zinc-800" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default SongsGridSkeleton;
