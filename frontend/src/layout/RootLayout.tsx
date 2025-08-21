import AudioPlayer from "@/components/shared/AudioPlayer";
import FriendsActivity from "@/components/shared/FriendsActivity";
import LeftSidebar from "@/components/shared/LeftSidebar";
import PlaybackControls from "@/components/shared/PlaybackControls";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useEffect, useState } from "react";
import { Outlet } from "react-router";

function RootLayout() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 640);
    }

    handleResize();

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex flex-col h-screen text-white bg-black ">
      <ResizablePanelGroup
        direction="horizontal"
        className="flex flex-1 p-2 overflow-hidden"
      >
        <AudioPlayer />
        {/* LEFT SIDEBAR */}
        <ResizablePanel
          defaultSize={20}
          minSize={isMobile ? 0 : 20}
          maxSize={30}
        >
          <LeftSidebar />
        </ResizablePanel>

        <ResizableHandle className="w-2 bg-black rounded-lg" />

        {/* Main content */}
        <ResizablePanel defaultSize={isMobile ? 80 : 60}>
          <Outlet />
        </ResizablePanel>

        {!isMobile && (
          <>
            <ResizableHandle className="w-2 bg-black rounded-lg" />

            {/* Right SIDEBAR */}
            <ResizablePanel
              defaultSize={20}
              minSize={0}
              maxSize={25}
              collapsedSize={0}
            >
              <FriendsActivity />
            </ResizablePanel>
          </>
        )}
      </ResizablePanelGroup>

      <PlaybackControls />
    </div>
  );
}

export default RootLayout;
