import "dotenv/config";
import mongoose from "mongoose";
import { Project } from "./models.js";
import { projects } from "../client/src/data.js";

await mongoose.connect(process.env.MONGO_URI);
await Project.deleteMany({});
await Project.insertMany(projects.map((p, i) => ({ ...p, order: i })));
console.log("Seeded " + projects.length + " projects");
await mongoose.disconnect();
