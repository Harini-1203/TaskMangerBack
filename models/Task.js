// models/Task.js
// This defines the structure (schema) of a Task document in MongoDB.

const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Task title is required"], // title must be provided
    trim: true,
  },
  description: {
    type: String,
    default: "",
    trim: true,
  },
  status: {
    type: String,
    enum: ["Pending", "Completed"], // status can only be one of these two values
    default: "Pending",
  },
  createdAt: {
    type: Date,
    default: Date.now, // automatically set when a task is created
  },
});

module.exports = mongoose.model("Task", taskSchema);
