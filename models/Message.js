import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  sender: { type: String, required: true },  // "user" or "bot"
  content: { type: String, required: true },
  time: { type: Date, default: Date.now }
});

export default mongoose.model("Message", messageSchema);