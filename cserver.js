const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const nodemailer = require("nodemailer");
const PORT = 5000;

const app = express();
app.use(bodyParser.json());
app.use(cors());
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
  subject: String,
  message: String,
  date: { type: Date, default: Date.now },
});

const Message = mongoose.model("Message", messageSchema);

// Nodemailer transporter setup (Example: Using Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your-email@gmail.com", // Your Gmail address
    pass: "your-email-password",   // Your Gmail app password (not the Gmail account password)
  },
});

// Register Route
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

// Login Route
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

// Send Message and Send Email
app.post("/send-message", async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const newMessage = new Message({ name, email, subject, message });
    await newMessage.save();

    // Send the email from the sender's email address with the provided subject and message
    const mailOptions = {
      from: email, // Sender's email from the form
      to: "recipient-email@example.com", // Recipient address (where you want the message to be sent)
      subject: subject, // Subject of the email from the form
      text: `You have a new message from: ${name}\nEmail: ${email}\nMessage: ${message}`, // Email body
    };

    transporter.sendMail(mailOptions, (err, info) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ error: "Error sending email." });
      }
      res.status(200).json({ success: "Message sent successfully and email notification sent!" });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "An error occurred while sending the message." });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index2.html'));
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
