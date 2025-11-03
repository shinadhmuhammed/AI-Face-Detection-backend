import mongoose from "mongoose";

const faceSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  descriptor: { type: [Number], required: true },
  createdAt: { type: Date, default: Date.now },
});

const Face = mongoose.model("Face", faceSchema);
export default Face;
