const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/loginDB")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ MongoDB connection error:", err));

// User Schema & Model
const userSchema = new mongoose.Schema({
  username: String,
  password: String, // plaintext for simplicity
});

const User = mongoose.model("User", userSchema);

// Serve HTML
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Register
app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const existingUser = await User.findOne({ username });
  if (existingUser) return res.send("⚠️ User already exists!");

  const newUser = new User({ username, password });
  await newUser.save();
  res.send("✅ Registration successful! You can now login.");
});

// Login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username, password });
  if (user) {
    res.send(`🎉 Welcome ${username}! You are logged in.`);
  } else {
    res.send("❌ Invalid username or password.");
  }
});

// Start server
app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
