import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { Project, Message } from "./models.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "20kb" }));

app.get("/api/projects", async (_req, res) => {
  res.json(await Project.find().sort("order"));
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};
  try {
    await Message.create({ name, email, message });
    res.status(201).json({ ok: true });
  } catch {
    res.status(400).json({ error: "Please fill every field and use a valid email." });
  }
});

await mongoose.connect(process.env.MONGO_URL);
const port = process.env.PORT || 5000;
app.listen(port, () => console.log("API running on port " + port));
