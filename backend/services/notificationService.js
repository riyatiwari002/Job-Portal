import Notification from "../models/Notification.js";

export const createNotification = async (userId, message) => {
  return await Notification.create({ user: userId, message });
};