import Emotion from "../models/emotionlog.js";
import { FaceService } from "../services/faceService.js";
import fs from "fs";

const faceService = new FaceService();

export const initializeModels = async () => {
  await faceService.loadModels();
};

export const registerFace = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !req.file) return res.status(400).json({ error: "Name and image required" });

    const result = await faceService.registerFace(name, req.file.path);
    fs.unlinkSync(req.file.path); 
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const recognizeFace = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Image required" });

    const { emotion } = req.body; 
    console.log(emotion,'emotion-=-=')

    const result = await faceService.recognizeFace(req.file.path);
    fs.unlinkSync(req.file.path);

    if (!result.success) {
      return res.status(404).json({ message: result.message });
    }
    await Emotion.create({
      user: result.match,
      emotion: emotion || "neutral",
    });

    res.json({ match: result.match, emotion });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


