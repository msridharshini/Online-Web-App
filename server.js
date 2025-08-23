const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Initialize app and port
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON from frontend

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/diaryApp", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Define Schema
const diarySchema = new mongoose.Schema({
  username: String,
  content: String,
  createdAt: { type: Date, default: Date.now },
});

// Create Model
const DiaryEntry = mongoose.model("DiaryEntry", diarySchema);

// POST: Add diary entry
app.post("/api/add", async (req, res) => {
  const { username, content } = req.body;
  try {
    const newEntry = new DiaryEntry({ username, content });
    await newEntry.save();
    res.json({ message: "Diary entry saved successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error saving entry", error: err });
  }
});

// PUT: Update diary entry by ID
app.put("/api/update/:id", async (req, res) => {
  const { id } = req.params;
  const { content } = req.body;
  try {
    await DiaryEntry.findByIdAndUpdate(id, { content });
    res.json({ message: "Entry updated successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error updating entry", error: err });
  }
});

// GET: Fetch all entries (optional)
app.get("/api/entries", async (req, res) => {
  try {
    const entries = await DiaryEntry.find().sort({ createdAt: -1 });
    res.json(entries);
  } catch (err) {
    res.status(500).json({ message: "Error fetching entries", error: err });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
