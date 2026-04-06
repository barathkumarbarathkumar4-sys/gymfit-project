const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connect
mongoose.connect("mongodb://127.0.0.1:27017/gymDB")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));

// User Model
const User = mongoose.model("User", {
  username: String,
  password: String
});

// Test Route
app.get("/", (req, res) => {
  res.send("Server + DB working 🚀");
});


// ---------------- REGISTER ----------------
app.post("/register", async (req, res) => {
  console.log("REGISTER BODY:", req.body); // 🔥 debug

  try {
    const { username, password } = req.body;

    const existing = await User.findOne({ username });
    if (existing) {
      return res.json({ message: "User already exists" });
    }

    const newUser = new User({ username, password });
    await newUser.save();

    console.log("User saved:", newUser); // 🔥 debug

    res.json({ message: "Registered successfully" });

  } catch (err) {
    console.log("REGISTER ERROR:", err);
    res.json({ message: "Error in register" });
  }
});


// ---------------- LOGIN ----------------
app.post("/login", async (req, res) => {
  console.log("LOGIN BODY:", req.body); // 🔥 debug

  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });

    console.log("USER FOUND:", user); // 🔥 debug

    if (user) {
      res.json({
        success: true,
        message: "Login successful"
      });
    } else {
      res.json({
        success: false,
        message: "Invalid credentials"
      });
    }

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.json({ message: "Error in login" });
  }
});


// ---------------- START SERVER ----------------
app.listen(5000, () => {
  console.log("Server started at http://localhost:5000");
});