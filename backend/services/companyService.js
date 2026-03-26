import Company from "../models/Company.js";

export const createCompany = async (data, userId) => {
  return await Company.create({ ...data, owner: userId });
};

export const getCompanies = async () => await Company.find();