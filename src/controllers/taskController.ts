import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createTask = async (req: Request & { user?: { id: string } }, res: Response) => {
  const userId = req.user?.id;
  const { title, status } = (req.body || {}) as { title: string; status?: string };

  if (!title) return res.status(400).json({ error: "Title is required" });

 const task = await prisma.task.create({
  data: {
    title,
    status: status || "pending", // <- default if missing
    userId: parseInt(req.user!.id, 10),
  },
});

  res.status(201).json(task);
};