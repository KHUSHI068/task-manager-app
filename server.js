import express from "express";
import cors from "cors";

const app = express();
app.use(cors({ origin: "http://localhost:3000" })); // frontend origin
app.use(express.json());

// In-memory task storage
let tasks = [];
let idCounter = 1;

// GET all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// POST new task
app.post("/tasks", (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  const newTask = { id: idCounter++, title };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on http://127.0.0.1:${PORT}`));