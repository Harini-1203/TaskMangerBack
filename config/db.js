// config/db.js
// This file handles connecting to our MongoDB database using Mongoose.

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Try connecting to MongoDB using the connection string from .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    // If connection fails, log the error and stop the server
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
