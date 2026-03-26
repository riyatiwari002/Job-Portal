import axiosClient from "../api/axiosClient";

export const getCompanies = () => axiosClient.get("/company");
export const createCompany = (data) => axiosClient.post("/company", data);
