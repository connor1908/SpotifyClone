export type Album = {
  _id: string;
  title: string;
  artist: string;
  imageUrl: string;
  releaseYear: number;
  songs: Song[];
};

export type Song = {
  _id: string;
  title: string;
  artist: string;
  albumId: string | null;
  imageUrl: string;
  duration: number;
  audioUrl: string;
  createdAt: string;
  updatedAt: string;
};

export type Stat = {
  totalAlbums: number;
  totalSongs: number;
  totalUsers: number;
  totalArtists: number;
};

export type Message = {
  _id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

export type User = {
  _id: string;
  clerkId: string;
  fullName: string;
  imageUrl: string;
};
