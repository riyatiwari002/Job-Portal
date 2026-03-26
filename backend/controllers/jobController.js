import * as service from "../services/jobService.js";

export const createJob = async (req, res) => {
  try {
    const job = await service.createJob(req.body, req.user._id);
    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getJobs = async (req, res) => {
  try {
    const jobs = await service.getJobs();
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
