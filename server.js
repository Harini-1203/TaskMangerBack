// server.js
// This is the main entry point for our backend server.

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors()); // allow requests from our React frontend
app.use(express.json()); // parse incoming JSON request bodies

// Simple test route
app.get("/", (req, res) => {
  res.send("Task Tracker API is running...");
});

// Task routes
app.use("/tasks", taskRoutes);

// Basic 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
