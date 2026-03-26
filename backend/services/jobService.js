import Job from "../models/Job.js";
import User from "../models/User.js";
import Notification from "../models/Notification.js";
import { sendNotification } from "../sockets/socket.js";

export const createJob = async (data, userId) => {
  const job = await Job.create({ ...data, createdBy: userId });

  // Notify all seekers in real-time
  const seekers = await User.find({ role: "seeker", isBlocked: false }).select("_id");

  const notifications = seekers.map((s) => ({
    user: s._id,
    message: `New job posted: "${job.title}" — ${job.location || ""}`,
  }));

  if (notifications.length > 0) {
    await Notification.insertMany(notifications);
    seekers.forEach((s) => {
      sendNotification(s._id.toString(), `🆕 New job: "${job.title}"`);
    });
  }

  return job;
};

export const getJobs = async () => await Job.find().populate("company createdBy", "name email");
