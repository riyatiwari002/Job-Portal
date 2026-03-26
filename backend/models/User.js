import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: {
    type: String,
    enum: ["seeker", "recruiter", "admin"],
    default: "seeker",
  },
  skills: [String],
  resume: String,
  isBlocked: { type: Boolean, default: false },
  otp: String,
  otpExpiry: Date,
}, { timestamps: true });

export default mongoose.model("User", userSchema);
