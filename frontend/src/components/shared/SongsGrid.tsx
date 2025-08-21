import type { Song } from "@/types";
import { useEffect } from "react";
import SongsGridSkeleton from "./skeletons/SongsGridSkeleton";
import { Button } from "../ui/button";
import PlayButton from "./PlayButton";

interface SongsGridProps {
  title: string;
  songs: Song[];
  fetchSongs: () => Promise<void>;
  isLoading: boolean;
}

function SongsGrid({ title, songs, fetchSongs, isLoading }: SongsGridProps) {
  useEffect(() => {
    fetchSongs();
  }, [fetchSongs]);

  if (isLoading) return <SongsGridSkeleton />;

  return (
    <div className="p-4 mb-8 sm:p-6">
      <div className="mb-4 flex-between">
        <h2 className="h2-bold">{title}</h2>
        <Button
          variant="link"
          className="text-sm text-zinc-400 hover:text-white"
        >
          Show all
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {songs.map((song) => (
          <div
            key={song._id}
            className="p-4 transition-all rounded-md cursor-pointer bg-zinc-800/40 hover:bg-zinc-700/40 group"
          >
            <div className="relative mb-4">
              <div className="overflow-hidden rounded-md shadow-lg aspect-square">
                <img
                  src={song.imageUrl}
                  alt={song.title}
                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <PlayButton song={song} />
            </div>

            <h3 className="mb-2 truncate h3-bold">{song.title}</h3>
            <p className="text-sm truncate text-zinc-400">{song.artist}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SongsGrid;
