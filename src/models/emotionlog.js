import mongoose from "mongoose";

const emotionLogSchema = new mongoose.Schema({
  user: { type: String, required: true },
  emotion: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

const Emotion = mongoose.model("Emotion", emotionLogSchema);
export default Emotion;
