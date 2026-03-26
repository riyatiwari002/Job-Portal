import * as service from "../services/adminService.js";

export const getStats = async (req, res) => {
  res.json(await service.getStats());
};