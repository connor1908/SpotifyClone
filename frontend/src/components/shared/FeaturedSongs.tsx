import { useMusicStore } from "@/stores/useMusicStore";
import { useEffect } from "react";
import FeaturedSongsSkeleton from "./skeletons/FeaturedSongsSkeleton";
import PlayButton from "./PlayButton";
import type { Song } from "@/types";

function FeaturedSongs({ featuredSongs }: { featuredSongs: Song[] }) {
  const { fetchFeaturedSongs, isLoading } = useMusicStore();

  useEffect(() => {
    fetchFeaturedSongs();
  }, [fetchFeaturedSongs]);

  if (isLoading) return <FeaturedSongsSkeleton />;

  return (
    <div className="p-4 sm:p-6">
      <h2 className="mb-6 h2-bold">Good afternoon</h2>
      <div className="grid gap-4 mb-8 grid-col-1 sm:grid-cols-2 lg:grid-cols-3">
        {featuredSongs.map((song) => (
          <div
            key={song._id}
            className="relative flex items-center overflow-hidden transition-colors rounded-md cursor-pointer bg-zinc-800/50 hover:bg-zinc-700/50 group"
          >
            <img
              src={song.imageUrl}
              alt={song.title}
              className="flex-shrink-0 object-cover w-16 h-16 sm:w-20 sm:h-20"
            />
            <div className="flex-1 p-4">
              <p className="font-medium truncate">{song.title}</p>
              <p className="text-sm truncate text-zinc-400">{song.artist}</p>
            </div>
            <PlayButton song={song} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeaturedSongs;
