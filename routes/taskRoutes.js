// routes/taskRoutes.js
// This file defines all the API endpoints related to tasks
// and connects them to the matching controller functions.

const express = require("express");
const router = express.Router();

const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

// GET /tasks -> fetch all tasks
router.get("/", getTasks);

// POST /tasks -> create a new task
router.post("/", createTask);

// PUT /tasks/:id -> update a task by id
router.put("/:id", updateTask);

// DELETE /tasks/:id -> delete a task by id
router.delete("/:id", deleteTask);

module.exports = router;
