import fs from "fs";
import path from "path";

export const ensureDir = dirPath => {
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });
};

export const saveJSON = (filePath, data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

export const readJSON = filePath => JSON.parse(fs.readFileSync(filePath, "utf-8"));

export const listFiles = dirPath => fs.readdirSync(dirPath);
