// index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB Error:", err));

// BMI Schema
const BmiEntry = mongoose.model(
  "BmiEntry",
  new mongoose.Schema({
    weight: Number,
    height: Number,
    bmi: Number,
    date: { type: Date, default: Date.now },
  })
);

// OpenAI setup (CommonJS)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ---------------------- ROUTES ----------------------

// ➤ Calculate BMI & Save
app.post("/api/bmi", async (req, res) => {
  try {
    const { weight, height } = req.body;
    if (!weight || !height)
      return res.status(400).json({ error: "Height & weight required" });

    const bmi = +(weight / ((height / 100) ** 2)).toFixed(2);

    const entry = new BmiEntry({ weight, height, bmi });
    await entry.save();

    res.json({ bmi });
  } catch (err) {
    console.error("BMI Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ➤ Get BMI History
app.get("/api/bmi", async (req, res) => {
  try {
    const entries = await BmiEntry.find().sort({ date: 1 });
    res.json(entries);
  } catch (err) {
    console.error("BMI History Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ➤ AI Fitness Suggestions (single correct route)
app.post("/api/chat", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt)
      return res.status(400).json({ error: "Prompt is required" });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const aiResponse = completion.choices[0].message.content;

    res.json({ message: aiResponse });

  } catch (err) {
    console.error("AI Chat Error:", err);
    res.status(500).json({ error: "AI server error" });
  }
});

// ---------------------- START SERVER ----------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
