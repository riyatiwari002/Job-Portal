import axiosClient from "../api/axiosClient";

export const getUsers = () => axiosClient.get("/users");
export const blockUser = (id, data) => axiosClient.put(`/users/block/${id}`, data);
