import { cn } from "@/lib/utils";
import { HomeIcon, Library, MessageCircle } from "lucide-react";
import { Link } from "react-router";
import { buttonVariants } from "../ui/button";
import { SignedIn } from "@clerk/clerk-react";
import { ScrollArea } from "../ui/scroll-area";
import PlayListSkeletonList from "./skeletons/PlayListSkeleton";
import { useMusicStore } from "@/stores/useMusicStore";
import { useEffect } from "react";
import Playlists from "./Playlists";

function LeftSidebar() {
  const { albums, fetchAlbums, isLoading } = useMusicStore();

  useEffect(() => {
    fetchAlbums();
  }, [fetchAlbums]);

  return (
    <div className="left-sidebar">
      {/* Navigation Menu */}
      <div className="p-4 rounded-lg bg-zinc-900">
        <div className="flex flex-col items-center gap-2">
          {/* Home link */}
          <Link
            to="/"
            className={cn(
              buttonVariants({
                variant: "ghost",
                className: "w-full justify-start hover:bg-zinc-800",
              })
            )}
          >
            <HomeIcon className="mr-2 size-5" />
            <span className="hidden md:inline">Home</span>
          </Link>

          {/* IF signed then only show the messages */}
          <SignedIn>
            <Link
              to="/chat"
              className={cn(
                buttonVariants({
                  variant: "ghost",
                  className: "w-full justify-start hover:bg-zinc-800",
                })
              )}
            >
              <MessageCircle className="mr-2 size-5" />
              <span className="hidden md:inline">Messages</span>
            </Link>
          </SignedIn>
        </div>
      </div>

      {/* Playlists section */}
      <div className="flex-1 p-4 rounded-lg bg-zinc-900">
        <div className="mb-4 flex-between">
          <div className="flex items-center px-2 ">
            <Library className="mr-2 size-5" />
            <span className="hidden md:inline">Playlists</span>
          </div>
        </div>
        <ScrollArea className="h-[calc(100vh-300px)]">
          <div className="space-y-2">
            {isLoading ? (
              <PlayListSkeletonList />
            ) : (
              albums.map((album) => <Playlists key={album._id} album={album} />)
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

export default LeftSidebar;
