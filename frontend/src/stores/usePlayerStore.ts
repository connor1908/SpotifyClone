import type { Song } from "@/types";
import { create } from "zustand";
import { useChatStore } from "./useChatStore";

interface PlayerStore {
  currentSong: Song | null;
  isPlaying: boolean;
  queue: Song[];
  currentIndex: number; // Index of the currently playing song in the queue

  initializeQueue: (songs: Song[]) => void;
  playAlbum: (songs: Song[], startIndex?: number) => void;
  setCurrentSong: (song: Song | null) => void;

  togglePlay: () => void;
  nextSong: () => void;
  prevSong: () => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  currentSong: null,
  isPlaying: false,
  queue: [],
  currentIndex: -1, //no song is currently playing or selected

  initializeQueue: (songs) => {
    set({
      queue: songs,
      currentSong: get().currentSong || songs[0],
      currentIndex: get().currentIndex === -1 ? 0 : get().currentIndex,
    });
  },

  playAlbum: (songs, startIndex = 0) => {
    if (!songs.length) return;

    const song = songs[startIndex];

    // socket activity
    const { socket } = useChatStore.getState();
    if (socket.auth && typeof socket.auth === "object") {
      socket.emit("update_activity", {
        userId: socket.auth.userId,
        activity: `Playing ${song.title} by ${song.artist}`,
      });
    }

    set({
      queue: songs,
      currentSong: song,
      currentIndex: startIndex,
      isPlaying: true,
    });
  },

  setCurrentSong: (song) => {
    if (!song) return;

    // socket activity
    const { socket } = useChatStore.getState();
    if (socket.auth && typeof socket.auth === "object") {
      socket.emit("update_activity", {
        userId: socket.auth.userId,
        activity: `Playing ${song.title} by ${song.artist}`,
      });
    }

    const songIndex = get().queue.findIndex((s) => s._id === song._id);

    set({
      currentSong: song,
      currentIndex: songIndex !== -1 ? songIndex : get().currentIndex,
      isPlaying: true,
    });
  },

  togglePlay: () => {
    const willStartPlaying = !get().isPlaying;

    const currentSong = get().currentSong;

    // socket activity
    const { socket } = useChatStore.getState();
    if (socket.auth && typeof socket.auth === "object") {
      socket.emit("update_activity", {
        userId: socket.auth.userId,
        activity:
          willStartPlaying && currentSong
            ? `Playing ${currentSong?.title} by ${currentSong?.artist}`
            : "Idle",
      });
    }

    set({
      isPlaying: willStartPlaying,
    });
  },

  nextSong: () => {
    const { currentIndex, queue } = get();
    const nextIndex = currentIndex + 1;

    // if next song exists, then play it
    if (nextIndex < queue.length) {
      const nextSong = queue[nextIndex];

      // socket activity
      const { socket } = useChatStore.getState();
      if (socket.auth && typeof socket.auth === "object") {
        socket.emit("update_activity", {
          userId: socket.auth.userId,
          activity: `Playing ${nextSong.title} by ${nextSong.artist}`,
        });
      }

      set({
        currentSong: nextSong,
        currentIndex: nextIndex,
        isPlaying: true,
      });
    } else {
      // no next song
      set({ isPlaying: false });
      // socket activity
      const { socket } = useChatStore.getState();
      if (socket.auth && typeof socket.auth === "object") {
        socket.emit("update_activity", {
          userId: socket.auth.userId,
          activity: `Idle`,
        });
      }
    }
  },

  prevSong: () => {
    const { currentIndex, queue } = get();

    const prevIndex = currentIndex - 1;

    if (prevIndex >= 0) {
      const prevSong = queue[prevIndex];

      // socket activity
      const { socket } = useChatStore.getState();
      if (socket.auth && typeof socket.auth === "object") {
        socket.emit("update_activity", {
          userId: socket.auth.userId,
          activity: `Playing ${prevSong.title} by ${prevSong.artist}`,
        });
      }

      set({
        currentSong: prevSong,
        currentIndex: prevIndex,
        isPlaying: true,
      });
    } else {
      // no prev song
      set({ isPlaying: false });
      // socket activity
      const { socket } = useChatStore.getState();
      if (socket.auth && typeof socket.auth === "object") {
        socket.emit("update_activity", {
          userId: socket.auth.userId,
          activity: `Idle`,
        });
      }
    }
  },
}));
