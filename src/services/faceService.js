import * as faceapi from "face-api.js";
import { Canvas, Image, ImageData, loadImage } from "canvas";
import {
  ensureDir,
  saveJSON,
  readJSON,
  listFiles,
} from "../utils/fileUtils.js";
import path from "path";
import { config } from "../config/index.js";
import Face from "../models/face.js";

faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

export class FaceService {
  constructor() {
    this.modelPath = config.MODEL_PATH;
    this.facesPath = config.FACES_PATH;
    ensureDir(this.facesPath);
  }

  async loadModels() {
    await Promise.all([
      faceapi.nets.ssdMobilenetv1.loadFromDisk(this.modelPath),
      faceapi.nets.faceLandmark68Net.loadFromDisk(this.modelPath),
      faceapi.nets.faceRecognitionNet.loadFromDisk(this.modelPath),
    ]);
    console.log("✅ Face models loaded successfully!");
  }

  async registerFace(name, imagePath) {
    const img = await loadImage(imagePath);
    const detection = await faceapi
      .detectSingleFace(img)
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detection) throw new Error("No face detected in the image.");

    const descriptor = Array.from(detection.descriptor);

    const existing = await Face.findOne({ name });
    console.log("Found existing face:", existing);

    if (existing) {
      return {
        message: `Face already registered registered successfully for ${name}`,
      };
    } else {
      await Face.create({ name, descriptor });
      console.log("✅ Created new face for", name);
    }

    return { message: `Face registered successfully for ${name}` };
  }

  async recognizeFace(imagePath) {
    const img = await loadImage(imagePath);
    const detection = await faceapi
      .detectSingleFace(img)
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detection) throw new Error("No face detected.");

    const allFaces = await Face.find();
    if (!allFaces.length) throw new Error("No registered faces in database.");

    const labeledDescriptors = allFaces.map((face) => {
      return new faceapi.LabeledFaceDescriptors(face.name, [
        new Float32Array(face.descriptor),
      ]);
    });

    const matcher = new faceapi.FaceMatcher(labeledDescriptors, 0.6);
    const bestMatch = matcher.findBestMatch(detection.descriptor);

    console.log("Best match:", bestMatch.toString());

    if (bestMatch.label === "unknown") {
      return { success: false, message: "Face not recognized in database" };
    }

    return { success: true, match: bestMatch.label };
  }
}
