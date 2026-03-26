import axiosClient from "../api/axiosClient";

export const applyJob = (data) => axiosClient.post("/applications/apply", data);
export const getApplications = () => axiosClient.get("/applications");
export const updateStatus = (id, data) => axiosClient.put(`/applications/${id}`, data);
