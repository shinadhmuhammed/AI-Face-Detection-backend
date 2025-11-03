import express from "express";
import multer from "multer";
import { registerFace, recognizeFace } from "../controllers/faceController.js";
import { config } from "../config/index.js";
import { ensureDir } from "../utils/fileUtils.js";

ensureDir(config.UPLOADS_PATH);
const upload = multer({ dest: config.UPLOADS_PATH });

const router = express.Router();

router.post("/register", upload.single("image"), registerFace);
router.post("/recognize", upload.single("image"), recognizeFace);

export default router;
