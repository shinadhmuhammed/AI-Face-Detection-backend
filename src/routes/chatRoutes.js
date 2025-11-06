import express from "express";
import { chatWithGemini } from "../controllers/chatController.js";
const chatRouter = express.Router()


chatRouter.post("/chat",  chatWithGemini);

export default chatRouter;