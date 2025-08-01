const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// 1. Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log("✅ Connected to MongoDB Atlas");
}).catch((err) => {
  console.error("❌ MongoDB connection error:", err);
});

// 2. Define Schema
const feedbackSchema = new mongoose.Schema({
  message: String,
  createdAt: { type: Date, default: Date.now }
});

// 3. Create Model
const Feedback = mongoose.model('Feedback', feedbackSchema);

// 4. POST Route to Save Feedback
app.post('/submit', async (req, res) => {
  const { feedback } = req.body;

  if (!feedback || feedback.trim() === "") {
    return res.status(400).json({ message: "Feedback is empty!" });
  }

  try {
    const newFeedback = new Feedback({ message: feedback });
    await newFeedback.save();

    res.json({ message: "✅ Feedback saved successfully!" });
  } catch (error) {
    console.error("❌ Error saving feedback:", error);
    res.status(500).json({ message: "Something went wrong!" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
