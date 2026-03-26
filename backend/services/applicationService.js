import Application from "../models/Application.js";
import Notification from "../models/Notification.js";
import { sendNotification } from "../sockets/socket.js";

export const applyJob = async (userId, jobId) => {
  const existing = await Application.findOne({ user: userId, job: jobId });
  if (existing) throw new Error("Already applied to this job");
  return await Application.create({ user: userId, job: jobId });
};

export const getApplications = async () =>
  await Application.find().populate("job user");

export const updateStatus = async (id, status) => {
  const app = await Application.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  ).populate("user job");

  if (app?.user) {
    // Save notification in DB
    await Notification.create({
      user: app.user._id,
      message: `Your application for "${app.job?.title || "a job"}" has been ${status}.`,
    });

    // Send real-time socket notification
    sendNotification(
      app.user._id.toString(),
      `Your application for "${app.job?.title || "a job"}" has been ${status}.`
    );
  }

  return app;
};
