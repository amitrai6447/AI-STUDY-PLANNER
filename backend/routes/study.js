import express from "express";
import StudyPlan from "../models/StudyPlan.js";

const router = express.Router();

// Add study task
router.post("/add", async (req, res) => {
  const { userId, subject, duration } = req.body;

  const today = new Date().toISOString().split("T")[0];


  const task = await StudyPlan.create({
    userId,
    subject,
    duration
  });

  res.json(task);
});

// Get user tasks
router.get("/:userId", async (req, res) => {
  const tasks = await StudyPlan.find({ userId: req.params.userId });
  res.json(tasks);
});

export default router;

// Mark task as completed
router.put("/complete/:id", async (req, res) => {
  const task = await StudyPlan.findByIdAndUpdate(
    req.params.id,
    { completed: true },
    { new: true }
  );
  res.json(task);
});

