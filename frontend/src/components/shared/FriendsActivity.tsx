import { useChatStore } from "@/stores/useChatStore";
import Loader from "./Loader";
import { useEffect } from "react";
import { HeadphonesIcon, Music, Users } from "lucide-react";
import { useUser } from "@clerk/clerk-react";
import { ScrollArea } from "../ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

function FriendsActivity() {
  const { isLoading, fetchUsers, users, onlineUsers, userActivites } =
    useChatStore();
  const { user } = useUser();
  // fetch all users except the current user
  useEffect(() => {
    if (user) fetchUsers();
  }, [fetchUsers, user]);

  if (isLoading) return <Loader />;

  return (
    <div className="flex flex-col h-full rounded-lg bg-zinc-900">
      <div className="p-4 border-b flex-between border-zinc-800">
        <div className="flex items-center gap-2">
          <Users className="size-5 shrink-0 text-emerald-500" />
          <h2 className="font-semibold">What they're listening to</h2>
        </div>
      </div>
      {!user && <LoginPrompt />}

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {users.map((user) => {
            const activity = userActivites.get(user.clerkId);
            const isPlaying = activity && activity !== "Idle";
            return (
              <div
                key={user._id}
                className="p-3 transition-colors rounded-md cursor-pointer hover:bg-zinc-800/50 group"
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar className="border size-10 border-zinc-800">
                      <AvatarImage src={user.imageUrl} alt={user.fullName} />
                      <AvatarFallback>{user.fullName[0]}</AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-zinc-900 
												${onlineUsers.has(user.clerkId) ? "bg-green-500" : "bg-zinc-500"}
												`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">
                        {user.fullName}
                      </span>
                      {isPlaying && (
                        <Music className="size-4 text-emerald-500 shrink-0" />
                      )}
                    </div>

                    {isPlaying ? (
                      <div className="mt-1">
                        <div className="mt-1 text-sm font-medium truncate">
                          {activity.replace("Playing ", "").split(" by ")[0]}
                        </div>
                        <div className="text-xs truncate text-zinc-400">
                          {activity.split(" by ")[1]}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-1 text-xs text-zinc-400">Idle</div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}

const LoginPrompt = () => (
  <div className="flex flex-col items-center justify-center h-full p-6 space-y-4 text-center">
    <div className="relative">
      <div
        className="absolute rounded-full opacity-75 -inset-1 bg-gradient-to-r from-emerald-500 to-sky-500 blur-lg animate-pulse"
        aria-hidden="true"
      />
      <div className="relative p-4 rounded-full bg-zinc-900">
        <HeadphonesIcon className="size-8 text-emerald-400" />
      </div>
    </div>

    <div className="space-y-2 max-w-[250px]">
      <h3 className="text-lg font-semibold text-white">
        See What Friends Are Playing
      </h3>
      <p className="text-sm text-zinc-400">
        Login to discover what music your friends are enjoying right now
      </p>
    </div>
  </div>
);

export default FriendsActivity;
