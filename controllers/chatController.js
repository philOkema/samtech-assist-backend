import Message from "../models/Message.js";

// Simple dummy AI responses
const dummyReplies = [
  "Hello! How can I assist you today?",
  "Thanks for your message. We’ll get back to you shortly.",
  "Our system is running smoothly!",
  "Can you clarify your request?",
  "SamTech Assist demo active."
];

export const handleChat = async (req, res) => {
  const userMessage = req.body.message;

  // Save user's message
  await Message.create({
    sender: "user",
    content: userMessage
  });

  // Dummy AI reply
  const reply =
    dummyReplies[Math.floor(Math.random() * dummyReplies.length)];

  // Save bot reply
  await Message.create({
    sender: "bot",
    content: reply
  });

  res.json({ reply });
};