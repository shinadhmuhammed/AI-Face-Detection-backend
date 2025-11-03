import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const config = {
  PORT: process.env.PORT || 5000,
  MONGODB_URI:process.env.MONGODB_URI,
  MODEL_PATH: path.join(__dirname, "../models"),
  FACES_PATH: path.join(__dirname, "../faces"),
  UPLOADS_PATH: path.join(__dirname, "../uploads"),
};
