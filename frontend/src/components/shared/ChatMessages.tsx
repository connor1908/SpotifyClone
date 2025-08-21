import type { Message, User } from "@/types";
import type { UserResource } from "@clerk/types";
import { ScrollArea } from "../ui/scroll-area";
import { Avatar, AvatarImage } from "../ui/avatar";
import { formatChatTime } from "@/lib/utils";

function ChatMessages({
  messages,
  user,
  selectedUser,
}: {
  messages: Message[];
  user: UserResource | null | undefined;
  selectedUser: User;
}) {
  return (
    <ScrollArea className="h-[calc(100vh-340px)]">
      <div className="p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message._id}
            className={`flex items-start gap-3 ${
              message.senderId === user?.id ? "flex-row-reverse" : ""
            }`}
          >
            <Avatar className="size-8">
              <AvatarImage
                src={
                  message.senderId === user?.id
                    ? user.imageUrl
                    : selectedUser.imageUrl
                }
              />
            </Avatar>

            <div
              className={`rounded-lg p-3 max-w-[70%]
													${message.senderId === user?.id ? "bg-green-500" : "bg-zinc-800"}
												`}
            >
              <p className="text-sm">{message.content}</p>
              <span className="block mt-1 text-xs text-zinc-300">
                {formatChatTime(message.createdAt)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

export default ChatMessages;
