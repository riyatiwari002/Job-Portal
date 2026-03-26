import * as service from "../services/applicationService.js";

export const applyJob = async (req, res) => {
  res.json(await service.applyJob(req.user._id, req.body.jobId));
};

export const updateStatus = async (req, res) => {
  res.json(await service.updateStatus(req.params.id, req.body.status));
};

export const getApplications = async (req, res) => {
  res.json(await service.getApplications());
};