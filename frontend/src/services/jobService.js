import axiosClient from "../api/axiosClient";

export const getJobs = () => axiosClient.get("/jobs");
export const createJob = (data) => axiosClient.post("/jobs", data);
