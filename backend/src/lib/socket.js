import { Server } from "socket.io";
import { Message } from "../models/messageModel.js";

export const initializeSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173", // frontend URL
      credentials: true,
      // methods: ["GET", "POST"],
    },
  });

  const userSockets = new Map(); // userId: socketId
  const userActivites = new Map(); // userId: activity

  io.on("connection", (socket) => {
    // listen to events from server/client
    // user became online
    socket.on("user_connected", (userId) => {
      userSockets.set(userId, socket.id);
      userActivites.set(userId, "Idle");

      // server to client => we use io.emit
      // broadcast to all sockets(users) that a new user has logged in
      io.emit("user_connected", userId);

      // what the user is listening to
      // broadcast to all sockets(users) what the user is listening to
      io.emit("activities", Array.from(userActivites.entries()));

      // client to server => we use socket.emit
      // once we log in, we want to know who else is also online
      socket.emit("users_online", Array.from(userSockets.keys()));
    });

    // start listining to music or pause it
    socket.on("update_activity", ({ userId, activity }) => {
      userActivites.set(userId, activity);
      io.emit("activities", { userId, activity });
    });

    // messages
    socket.on("send_message", async (data) => {
      try {
        const { senderId, receiverId, content } = data;
        // save message to the db
        const message = await Message.create({ senderId, receiverId, content });

        // send to receiver, if they are online
        const receiverSocketId = userSockets.get(receiverId);
        if (receiverSocketId) {
          io.to(receiverSocketId).emit("receive_message", message);
        }

        // send to sender so that we can render the UI
        socket.emit("message_sent", message);
      } catch (error) {
        console.error("Message Error:", error);
        socket.emit("message_error", error.message);
      }
    });

    // user disconnects
    socket.on("disconnect", () => {
      let disconnectedUserId;
      for (const [userId, socketId] of userSockets.entries()) {
        // find the user that disconnected
        if (socketId === socket.id) {
          disconnectedUserId = userId;
          userSockets.delete(userId);
          userActivites.delete(userId);
          break;
        }
      }
      if (disconnectedUserId) {
        // broadcast to all sockets(users) that a user has disconnected
        io.emit("user_disconnected", disconnectedUserId);
      }
    });
  });
};
