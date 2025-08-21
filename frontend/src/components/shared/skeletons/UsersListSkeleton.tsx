import { Skeleton } from "@/components/ui/skeleton";

function UsersListSkeleton() {
  return Array.from({ length: 4 }).map((_, i) => (
    <div
      key={i}
      className="flex items-center justify-center gap-3 p-3 rounded-lg lg:justify-start "
    >
      <Skeleton className="w-12 h-12 rounded-full bg-zinc-800" />
      <div className="flex-1 hidden lg:block">
        <Skeleton className="w-24 h-4 mb-2 rounded bg-zinc-800" />
        <Skeleton className="w-32 h-3 rounded bg-zinc-800" />
      </div>
    </div>
  ));
}

export default UsersListSkeleton;
