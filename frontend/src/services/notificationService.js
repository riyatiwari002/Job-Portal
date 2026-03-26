import axiosClient from "../api/axiosClient";

export const getMyNotifications = () => axiosClient.get("/notifications");
export const markAllRead = () => axiosClient.put("/notifications/read");
