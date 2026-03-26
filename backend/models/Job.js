import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  location: { type: String, required: true },
  salary: { type: Number },
  jobType: {
    type: String,
    enum: ["full-time", "part-time", "internship"],
    default: "full-time",
  },
  experience: { type: Number, default: 0 },
  skills: [String],
  company: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

export default mongoose.model("Job", jobSchema);
