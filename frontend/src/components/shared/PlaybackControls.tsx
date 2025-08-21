import { usePlayerStore } from "@/stores/usePlayerStore";
import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { Pause, Play, SkipBack, SkipForward, Volume1 } from "lucide-react";
import { formatTime } from "@/lib/utils";
import { Slider } from "../ui/slider";

function PlaybackControls() {
  const { currentSong, isPlaying, nextSong, prevSong, togglePlay } =
    usePlayerStore();

  const [volume, setVolume] = useState(75);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  // const [gradient, setGradient] = useState<string>("");

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // whenever currentSong changes run this
  useEffect(() => {
    audioRef.current = document.querySelector("audio");
    const audio = audioRef.current;
    if (!audio) return;

    function updateTime() {
      setCurrentTime(audio?.currentTime || 0);
    }

    function updateDuration() {
      setDuration(audio?.duration || 0);
    }

    function handleEnded() {
      usePlayerStore.setState({ isPlaying: false });
    }

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", handleEnded);

    // cleanup
    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [currentSong]);

  // useEffect(() => {
  //   if (!currentSong?.imageUrl) return;

  //   const img = new Image();
  //   img.crossOrigin = "anonymous"; // Needed for CORS-safe image extraction
  //   img.src = currentSong.imageUrl;

  //   img.onload = () => {
  //     Vibrant.from(img)
  //       .getPalette()
  //       .then((palette) => {
  //         const from = palette.Vibrant?.hex || "#5038a0";
  //         // const via = palette.Muted?.hex || "#2c2c2c";
  //         const to = palette.DarkMuted?.hex || "#111";

  //         //  ${via} 50%,
  //         setGradient(`linear-gradient(to bottom, ${from} 50%, ${to} 100%)`);
  //       })
  //       .catch((err) => {
  //         console.error("Failed to extract palette", err);
  //       });
  //   };
  // }, [currentSong]);

  function handleSeek(value: number[]) {
    if (audioRef.current) audioRef.current.currentTime = value[0];
  }

  function handleVolume(value: number[]) {
    setVolume(value[0]);
    if (audioRef.current) audioRef.current.volume = value[0] / 100;
  }

  return (
    <footer className="h-20 px-4 border-t  sm:h-24 bg-zinc-900 border-zinc-800">
      <div className="flex-between h-full max-w-[1800px] mx-auto">
        {/* currently playing song */}
        <div className="items-center gap-4 hiddden sm:flex min-w-[180px] w-[30%]">
          {currentSong && (
            <>
              <img
                src={currentSong.imageUrl}
                alt={currentSong.title}
                className="object-cover rounded-md w-14 h-14"
              />
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate cursor-pointer hover:underline">
                  {currentSong.title}
                </div>
                <div className="text-sm truncate cursor-pointer text-zinc-400 hover:underline">
                  {currentSong.artist}
                </div>
              </div>
            </>
          )}
        </div>

        {/* player controls */}
        <div className="flex flex-col items-center flex-1 max-w-full gap-2 sm:max-w-[45%]">
          <div className="flex items-center gap-4 sm:gap-6">
            <Button
              size="icon"
              variant="ghost"
              className="hover:text-white text-zinc-400"
              onClick={prevSong}
              disabled={!currentSong}
            >
              <SkipBack className="w-4 h-4" />
            </Button>

            <Button
              size="icon"
              className="w-8 h-8 text-black bg-white rounded-full hover:bg-white/80"
              onClick={togglePlay}
              disabled={!currentSong}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className="hover:text-white text-zinc-400"
              onClick={nextSong}
              disabled={!currentSong}
            >
              <SkipForward className="w-4 h-4" />
            </Button>
          </div>

          <div className="items-center hidden w-full gap-2 sm:flex">
            <div className="text-xs text-zinc-400">
              {formatTime(currentTime)}
            </div>
            <Slider
              value={[currentTime]}
              onValueChange={handleSeek}
              max={duration || 100}
              step={1}
              className="w-full hover:cursor-grab active:cursor-grabbing"
            />
            <div className="text-xs text-zinc-400">{formatTime(duration)}</div>
          </div>
        </div>

        {/* Volume Controls */}
        <div className="items-center justify-end hidden gap-4 sm:flex min-w-[180px] w-[30%]">
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              className="hover:text-white text-zinc-400"
            >
              <Volume1 className="w-4 h-4" />
            </Button>

            <Slider
              value={[volume]}
              max={100}
              step={1}
              className="w-24 hover:cursor-grab active:cursor-grabbing"
              onValueChange={handleVolume}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default PlaybackControls;
