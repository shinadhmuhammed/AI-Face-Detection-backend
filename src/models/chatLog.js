import mongoose from "mongoose";

const ChatLogSchema = new mongoose.Schema(
  {
    user: {
      type: String,
      required: true,
      trim: true,
    },
    userMessage: {
      type: String,
      required: true,
    },
    geminiResponse: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Chat = mongoose.model("Chat", ChatLogSchema);
export default Chat;
