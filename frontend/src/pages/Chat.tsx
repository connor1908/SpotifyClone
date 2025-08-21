import ChatHeader from "@/components/shared/ChatHeader";
import ChatMessages from "@/components/shared/ChatMessages";
import ChatMessageInput from "@/components/shared/ChatMessageInput";
import Topbar from "@/components/shared/Topbar";
import UsersList from "@/components/shared/UsersList";
import { useChatStore } from "@/stores/useChatStore";
import { useUser } from "@clerk/clerk-react";
import { useEffect } from "react";

function Chat() {
  const { user } = useUser();
  const { messages, selectedUser, fetchUsers, fetchMessages } = useChatStore();

  useEffect(() => {
    if (user) fetchUsers();
  }, [fetchUsers, user]);

  useEffect(() => {
    if (selectedUser) fetchMessages(selectedUser.clerkId);
  }, [fetchMessages, selectedUser]);

  return (
    <div className="h-full overflow-hidden rounded-lg bg-gradient-to-b from-zinc-800 to-zinc-900">
      <Topbar />
      <div className="grid grid-cols-[80px_1fr] lg:grid-cols-[300px_1fr] h-[calc(100vh-180px)]">
        <UsersList />

        <div className="flex flex-col h-full">
          {selectedUser ? (
            <>
              <ChatHeader />
              <ChatMessages
                messages={messages}
                user={user}
                selectedUser={selectedUser}
              />
              <ChatMessageInput />
            </>
          ) : (
            <NoConversationPlaceholder />
          )}
        </div>
      </div>
    </div>
  );
}

export default Chat;

const NoConversationPlaceholder = () => (
  <div className="flex flex-col items-center justify-center h-full space-y-6">
    <img src="/spotify.png" alt="Spotify" className="size-16" />
    <div className="text-center">
      <h3 className="mb-1 text-lg font-medium text-zinc-300">
        No conversation selected
      </h3>
      <p className="text-sm text-zinc-500">Choose a friend to start chatting</p>
    </div>
  </div>
);
