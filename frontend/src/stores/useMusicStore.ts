import { axiosInstance } from "@/lib/axios";
import type { Album, Song, Stat } from "@/types";
import { toast } from "sonner";
import { create } from "zustand";

interface MusicStore {
  // album
  albums: Album[];
  currentAlbum: Album | null;

  //states
  isLoading: boolean;
  error: string | null;

  //songs
  songs: Song[];
  featuredSongs: Song[];
  madeForYouSongs: Song[];
  trendingSongs: Song[];

  // stats
  stats: Stat;

  // Actions for albums
  fetchAlbums: () => Promise<void>;
  fetchAlbumById: (id: string) => Promise<void>;
  deleteAlbum: (id: string) => Promise<void>;

  //Actions for songs
  fetchSongs: () => Promise<void>;
  fetchFeaturedSongs: () => Promise<void>;
  fetchTrendingSongs: () => Promise<void>;
  fetchMadeForYouSongs: () => Promise<void>;
  deleteSong: (id: string) => Promise<void>;

  // Action for stats
  fetchStats: () => Promise<void>;
}

export const useMusicStore = create<MusicStore>((set) => ({
  // states
  isLoading: false,
  error: null,

  // albums
  albums: [],
  currentAlbum: null,

  //songs
  songs: [],
  featuredSongs: [],
  madeForYouSongs: [],
  trendingSongs: [],

  // stats
  stats: {
    totalAlbums: 0,
    totalSongs: 0,
    totalArtists: 0,
    totalUsers: 0,
  },

  // Action implementations
  // Albums
  fetchAlbums: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get("/albums");
      set({ albums: response.data });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchAlbumById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get(`/albums/${id}`);
      set({ currentAlbum: response.data });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      });
    } finally {
      set({ isLoading: false });
    }
  },

  deleteAlbum: async (id) => {
    set({ isLoading: true, error: null });
    try {
      // delete album
      await axiosInstance.delete(`/admin/albums/${id}`);

      // remove album from state
      // so that the UI is updated
      set((state) => ({
        albums: state.albums.filter((album) => album._id !== id),
        // map through the songs and set the album to null
        songs: state.songs.map((song) =>
          song.albumId === state.albums.find((album) => album._id === id)?._id
            ? { ...song, album: null }
            : song
        ),
      }));

      toast.success("Album deleted successfully");
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      });
      toast.error("Failed to delete album");
    } finally {
      set({ isLoading: false });
    }
  },

  // Songs
  fetchSongs: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get("/songs");
      set({ songs: response.data });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchFeaturedSongs: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get("/songs/featured");
      set({ featuredSongs: response.data });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchMadeForYouSongs: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get("/songs/made-for-you");
      set({ madeForYouSongs: response.data });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchTrendingSongs: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get("/songs/trending");
      set({ trendingSongs: response.data });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      });
    } finally {
      set({ isLoading: false });
    }
  },

  deleteSong: async (id) => {
    set({ isLoading: true, error: null });
    try {
      // delete song
      await axiosInstance.delete(`/admin/songs/${id}`);

      // remove song from state
      // so that the UI is updated
      set((state) => ({
        songs: state.songs.filter((song) => song._id !== id),
      }));
      toast.success("Song deleted successfully");
    } catch (error) {
      toast.error("Failed to delete song");
      set({
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      });
    } finally {
      set({ isLoading: false });
    }
  },

  // Stats
  fetchStats: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get("/stats");
      set({ stats: response.data });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      });
    } finally {
      set({ isLoading: false });
    }
  },
}));
