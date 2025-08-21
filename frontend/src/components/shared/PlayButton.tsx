import { usePlayerStore } from "@/stores/usePlayerStore";
import type { Song } from "@/types";
import { Button } from "../ui/button";
import { Pause, Play } from "lucide-react";

function PlayButton({ song }: { song: Song }) {
  const { currentSong, isPlaying, setCurrentSong, togglePlay } =
    usePlayerStore();
  const isCurrentSong = song._id === currentSong?._id;

  function handlePlaySong() {
    if (isCurrentSong) togglePlay();
    else setCurrentSong(song);
  }
  return (
    <Button
      onClick={handlePlaySong}
      className={`absolute bottom-3 right-2 bg-green-500 hover:bg-green-400 hover:scale-105 transition-all 
				opacity-0 translate-y-2 group-hover:translate-y-0 ${
          isCurrentSong ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
    >
      {isCurrentSong && isPlaying ? (
        <Pause className="text-white size-5" />
      ) : (
        <Play className="text-white size-5" />
      )}{" "}
    </Button>
  );
}

export default PlayButton;
