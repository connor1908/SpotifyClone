import Loader from "@/components/shared/Loader";
import SongsTable from "@/components/shared/SongsTable";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMusicStore } from "@/stores/useMusicStore";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Vibrant } from "node-vibrant/browser";
import { usePlayerStore } from "@/stores/usePlayerStore";

function Album() {
  const { id } = useParams();
  const { isLoading, currentAlbum, fetchAlbumById } = useMusicStore();
  const { currentSong, togglePlay, playAlbum, isPlaying } = usePlayerStore();
  const [gradient, setGradient] = useState<string>("");

  // for fetching album by id
  useEffect(() => {
    fetchAlbumById(id || "");
  }, [fetchAlbumById, id]);

  // Set gradient based on album image
  // Extract dominant colors when album loads
  useEffect(() => {
    if (!currentAlbum?.imageUrl) return;

    const img = new Image();
    img.crossOrigin = "anonymous"; // Needed for CORS-safe image extraction
    img.src = currentAlbum.imageUrl;

    img.onload = () => {
      Vibrant.from(img)
        .getPalette()
        .then((palette) => {
          const from = palette.Vibrant?.hex || "#5038a0";
          const via = palette.Muted?.hex || "#2c2c2c";
          const to = palette.DarkMuted?.hex || "#111";

          setGradient(
            `linear-gradient(to bottom, ${from} 0%, ${via} 50%, ${to} 100%)`
          );
        })
        .catch((err) => {
          console.error("Failed to extract palette", err);
        });
    };
  }, [currentAlbum]);

  if (isLoading) return <Loader />;

  function handlePlayAlbum() {
    if (!currentAlbum) return;

    const isCurrentAlbumPlaying = currentAlbum.songs.some(
      (song) => song._id === currentSong?._id
    );
    // If album is already playing, toggle play
    if (isCurrentAlbumPlaying) togglePlay();
    // else play first song
    else playAlbum(currentAlbum?.songs, 0);
  }

  return (
    <div className="relative h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ backgroundImage: gradient }}
      />

      {/* Scrollable Content */}
      <ScrollArea className="w-full h-full rounded-md">
        <div className="p-4 mb-32 space-y-8">
          {/* Top section */}
          <div className="flex gap-6">
            <img
              src={currentAlbum?.imageUrl}
              alt={currentAlbum?.title}
              className="rounded w-[240px] h-[240px] shadow-xl"
            />
            <div className="flex flex-col justify-end">
              <p className="text-sm font-medium">Album</p>
              <h1 className="my-4 h1-bold">{currentAlbum?.title}</h1>
              <div className="flex items-center gap-2 text-sm text-zinc-100">
                <span className="font-medium">{currentAlbum?.artist}</span>
                <span>- {currentAlbum?.songs.length} songs</span>
                <span>- {currentAlbum?.releaseYear}</span>
              </div>
            </div>
          </div>
          {/* Play button */}
          <div className="flex items-center gap-6">
            <Button
              size="icon"
              onClick={handlePlayAlbum}
              className="transition-all bg-green-500 rounded-full w-14 h-14 hover:bg-green-400 hover:scale-105"
            >
              {isPlaying &&
              currentAlbum?.songs.some(
                (song) => song._id === currentSong?._id
              ) ? (
                <Pause className="text-white size-6" />
              ) : (
                <Play className="text-white size-6" />
              )}
            </Button>
          </div>
          {/* Song table */}
          <SongsTable currentSong={currentSong} currentAlbum={currentAlbum} />
        </div>
      </ScrollArea>
    </div>
  );
}

export default Album;
