import mongoose from "mongoose";

export const Project = mongoose.model("Project", new mongoose.Schema({
  title: String, summary: String, details: String, tech: [String],
  demo: String, code: String, order: Number
}));

export const Message = mongoose.model("Message", new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, match: /^\S+@\S+\.\S+$/ },
  message: { type: String, required: true, trim: true, maxlength: 2000 }
}, { timestamps: true }));
