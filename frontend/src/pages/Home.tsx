import FeaturedSongs from "@/components/shared/FeaturedSongs";
import SongsGrid from "@/components/shared/SongsGrid";
import Topbar from "@/components/shared/Topbar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMusicStore } from "@/stores/useMusicStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useEffect } from "react";

function Home() {
  const {
    fetchMadeForYouSongs,
    fetchTrendingSongs,
    madeForYouSongs,
    trendingSongs,
    featuredSongs,
    isLoading,
  } = useMusicStore();

  const { initializeQueue } = usePlayerStore();

  useEffect(() => {
    if (
      madeForYouSongs.length > 0 &&
      trendingSongs.length > 0 &&
      featuredSongs.length > 0
    ) {
      const allSongs = [...featuredSongs, ...madeForYouSongs, ...trendingSongs];
      initializeQueue(allSongs);
    }
  }, [initializeQueue, madeForYouSongs, trendingSongs, featuredSongs]);

  return (
    <div className="h-full overflow-hidden rounded-md bg-gradient-to-b from-zinc-800 to-zinc-900">
      <Topbar />
      <ScrollArea className="h-[calc(100vh-180px)]">
        {/* featuredSongs={featuredSongs} */}
        <FeaturedSongs featuredSongs={featuredSongs} />

        <div className="space-y-8">
          <SongsGrid
            title="Made for you"
            songs={madeForYouSongs}
            fetchSongs={fetchMadeForYouSongs}
            isLoading={isLoading}
          />
          <SongsGrid
            title="Trending"
            songs={trendingSongs}
            fetchSongs={fetchTrendingSongs}
            isLoading={isLoading}
          />
        </div>
      </ScrollArea>
    </div>
  );
}

export default Home;
