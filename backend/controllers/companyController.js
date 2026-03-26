import * as service from "../services/companyService.js";

export const createCompany = async (req, res) => {
  res.json(await service.createCompany(req.body, req.user._id));
};

export const getCompanies = async (req, res) => {
  res.json(await service.getCompanies());
};