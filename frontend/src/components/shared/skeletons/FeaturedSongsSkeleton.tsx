import { Skeleton } from "@/components/ui/skeleton";

function FeaturedSongsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex items-center overflow-hidden rounded-md">
          <Skeleton className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 bg-zinc-800" />
          <div className="flex-1 p-4">
            <Skeleton className="w-3/4 h-4 mb-2 bg-zinc-800" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default FeaturedSongsSkeleton;
