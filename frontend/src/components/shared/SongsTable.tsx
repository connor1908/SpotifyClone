import { formatDuration } from "@/lib/utils";
import { usePlayerStore } from "@/stores/usePlayerStore";
import type { Album, Song } from "@/types";
import { Play } from "lucide-react";

function SongsTable({
  currentAlbum,
  currentSong,
}: {
  currentAlbum: Album | null;
  currentSong: Song | null;
}) {
  const { playAlbum, isPlaying } = usePlayerStore();

  function handlePlaySong(index: number) {
    playAlbum(currentAlbum?.songs || [], index);
  }

  return (
    <div className="bg-black/20 backdrop-blur-sm">
      <div className="grid grid-cols-[16px_4fr_2fr_1fr] gap-4 px-10 py-2 text-sm text-zinc-400 border-b border-white/5">
        <div>#</div>
        <div>Title</div>
        <div>Released Date</div>
        <div>Duration</div>
      </div>

      {/* Songs list */}
      <div className="px-6">
        <div className="py-4 space-y-2">
          {currentAlbum?.songs.map((song, index) => {
            const isCurrentSong = song._id === currentSong?._id;
            return (
              <div
                key={song._id}
                onClick={() => handlePlaySong(index)}
                className="grid grid-cols-[16px_4fr_2fr_1fr] gap-4 px-4 py-2 text-sm text-zinc-400 hover:bg-white/5 rounded-md cursor-pointer group"
              >
                <div className="flex-center">
                  {isCurrentSong && isPlaying ? (
                    <div className="text-green-500 size-4">♫</div>
                  ) : (
                    <span className="group-hover:hidden">{index + 1}</span>
                  )}
                  {!isCurrentSong && (
                    <Play className="hidden w-4 h-4 group-hover:block" />
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={song.imageUrl}
                    alt={song.title}
                    className="size-10"
                  />

                  <div>
                    <div className="font-medium text-white">{song.title}</div>
                    <div>{song.artist}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  {song.createdAt.split("T")[0]}
                </div>
                <div className="flex items-center">
                  {formatDuration(song.duration)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default SongsTable;
