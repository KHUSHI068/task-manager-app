import express from "express";
import cors from "cors";
import pkg from "@prisma/client";

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const app = express();
app.use(cors());
app.use(express.json());

// GET tasks
app.get("/tasks", async (req, res) => {
  const tasks = await prisma.task.findMany();
  res.json(tasks);
});

// ADD task
app.post("/tasks", async (req, res) => {
  const { title } = req.body;
  const task = await prisma.task.create({
    data: { title }
  });
  res.json(task);
});

// DELETE task
app.delete("/tasks/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await prisma.task.delete({ where: { id } });
  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Backend running on 5000 🚀"));