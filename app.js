import express from "express";
import cors from "cors";
import faceRoutes from "./src/routes/faceRoutes.js";
import chatRouter from "./src/routes/chatRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/face", faceRoutes);
app.use("/api/chat", chatRouter);

export default app;
