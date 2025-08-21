import { Message } from "../models/messageModel.js";
import { User } from "../models/userModel.js";

export const getAllUsers = async (req, res, next) => {
  try {
    const currentUserId = req.auth().userId;
    // Fetch all users except the current user
    const users = await User.find({ clerkId: { $ne: currentUserId } });

    if (!users) {
      return res.status(404).json({ message: "No users found" });
    }

    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    next(error);
  }
};

export const getMessages = async (req, res, next) => {
  try {
    const myId = req.auth().userId;
    const { userId } = req.params;

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: userId },
        { senderId: userId, receiverId: myId },
      ],
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    next(error);
  }
};
