// controllers/taskController.js
// This file contains all the logic for handling task-related requests.
// Keeping this separate from routes makes the code easier to read.

const Task = require("../models/Task");

// @desc    Get all tasks
// @route   GET /tasks
const getTasks = async (req, res) => {
  try {
    // Sort by newest first
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tasks", error: error.message });
  }
};

// @desc    Create a new task
// @route   POST /tasks
const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    // Basic validation - title is required
    if (!title || title.trim() === "") {
      return res.status(400).json({ message: "Task title is required" });
    }

    const newTask = new Task({
      title,
      description,
      status,
    });

    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (error) {
    res.status(500).json({ message: "Failed to create task", error: error.message });
  }
};

// @desc    Update an existing task
// @route   PUT /tasks/:id
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    // Basic validation - title cannot be emptied out on update
    if (title !== undefined && title.trim() === "") {
      return res.status(400).json({ message: "Task title cannot be empty" });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { title, description, status },
      { new: true, runValidators: true } // return the updated document
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: "Failed to update task", error: error.message });
  }
};

// @desc    Delete a task
// @route   DELETE /tasks/:id
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted successfully", id });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete task", error: error.message });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
