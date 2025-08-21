import { usePlayerStore } from "@/stores/usePlayerStore";
import { useEffect, useRef } from "react";

function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const prevSongRef = useRef<string | null>(null);

  const { currentSong, isPlaying, nextSong } = usePlayerStore();

  // handle play/pause logic
  useEffect(() => {
    if (isPlaying) audioRef.current?.play();
    else audioRef.current?.pause();
  }, [isPlaying]);

  // when song ends play next one
  useEffect(() => {
    const audio = audioRef.current;

    function handleEndedSong() {
      nextSong();
    }

    audio?.addEventListener("ended", handleEndedSong);

    // cleanup
    return () => audio?.removeEventListener("ended", handleEndedSong);
  }, [nextSong]);

  // handle song changes
  useEffect(() => {
    if (!currentSong || !audioRef.current) return;

    const audio = audioRef.current;

    // check if this is a new song
    const isSongChanged = prevSongRef.current !== currentSong?.audioUrl;
    if (isSongChanged) {
      audio.src = currentSong?.audioUrl;
      // reset the playback position
      audio.currentTime = 0;
      // update prev song to the current song
      prevSongRef.current = currentSong?.audioUrl;
      if (isPlaying) audio.play();
    }
  }, [currentSong, isPlaying]);

  return <audio ref={audioRef} />;
}

export default AudioPlayer;
