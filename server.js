const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const PORT = 5000;
const multer = require("multer");
const fs = require('fs');
// ...existing code...
const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(__dirname));

mongoose.connect("mongodb://localhost:27017/Fit-Vibe", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
});

const User = mongoose.model("User", userSchema);

const messageSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  date: { type: Date, default: Date.now },
});

const Message = mongoose.model("Message", messageSchema);

app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return res.json({ success: false, message: "Username already taken." });
  }

  const newUser = new User({ username, password });
  await newUser.save();
  return res.json({ success: true, message: "User registered successfully." });
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });

  if (!user) {
    return res.json({ success: false, message: "User not found. Please register first!" });
  }

  if (user.password !== password) {
    return res.json({ success: false, message: "Invalid credentials. Please try again." });
  }

  return res.json({ success: true, message: "Login successful!" });
});

app.post("/send-message", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const newMessage = new Message({ name, email, message });
    await newMessage.save();
    res.status(200).json({ success: "Message sent successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "An error occurred while sending the message." });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index2.html'));
});
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Make sure this folder exists
  },
  filename: function (req, file, cb) {
    // Save with original name and timestamp to avoid conflicts
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// Upload endpoint
app.post('/upload', upload.single('workoutImage'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }
  res.json({ message: 'Image uploaded successfully!', filename: req.file.filename, url: `/uploads/${req.file.filename}` });
});
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));