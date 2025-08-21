import type { Album } from "@/types";
import { Link } from "react-router";

interface PlaylistsProps {
  album: Album;
}

function Playlists({ album }: PlaylistsProps) {
  return (
    <Link
      to={`/albums/${album._id}`}
      className="flex items-center gap-3 p-2 rounded-md cursor-pointer hover:bg-zinc-800"
    >
      <img
        src={album.imageUrl}
        alt={album.title}
        className="object-cover rounded-md size-12"
      />

      <div className="flex-1 hidden min-w-0 md:block">
        <p className="font-medium truncate">{album.title}</p>
        <p className="text-sm truncate text-zinc-400">Album - {album.artist}</p>
      </div>
    </Link>
  );
}

export default Playlists;
