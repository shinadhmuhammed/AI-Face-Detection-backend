import express from "express";
import cors from "cors";
import faceRoutes from "./src/routes/faceRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/face", faceRoutes);

export default app;
