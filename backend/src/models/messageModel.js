import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    senderId: {
      type: String, //clerk Id
      required: true,
    },
    receiverId: {
      type: String, //clerk Id
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true } //createdAt, updatedAt
);

export const Message = mongoose.model("Message", messageSchema);
