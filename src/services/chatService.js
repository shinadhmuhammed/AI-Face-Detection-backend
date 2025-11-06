import { GoogleGenerativeAI } from "@google/generative-ai";

export class GeminiService {
  constructor(apiKey) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  }

  async getResponse(message, user = "Anonymous", emotion = "neutral") {
    try {
      const prompt = `User (${user}) is feeling ${emotion}.
They said: "${message}".
Respond empathetically as a friendly emotional companion.`;

      const result = await this.model.generateContent(prompt);
      const reply = result.response.text();
      return reply;
    } catch (error) {
      console.error("❌ Gemini API error:", error);
      throw new Error("Failed to get Gemini response");
    }
  }
}
