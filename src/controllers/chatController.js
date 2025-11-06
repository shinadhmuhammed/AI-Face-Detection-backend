import Chat from "../models/chatLog.js";
import { GeminiService } from "../services/chatService.js";

const geminiService = new GeminiService(process.env.GEMINI_API_KEY);

export const chatWithGemini = async (req, res) => {
  try {
    const { message, user, emotion, guest } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const geminiReply = await geminiService.getResponse(message, user, emotion);

    let chat = null;
    if (!guest) {
      chat = await Chat.create({
        user: user || "Anonymous",
        userMessage: message,
        geminiResponse: geminiReply,
        emotion: emotion,
      });
    }

    res.json({ reply: geminiReply, chat, guest });
  } catch (error) {
    console.error("Chat controller error:", error);
    res.status(500).json({ error: "Failed to communicate with Gemini" });
  }
};

export const getChatWithGemini = async (req, res) => {
  try {
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error..!" });
  }
};
