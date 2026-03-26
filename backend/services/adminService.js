import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";

export const getStats = async () => {
  const users = await User.countDocuments();
  const jobs = await Job.countDocuments();
  const applications = await Application.countDocuments();

  return { users, jobs, applications };
};