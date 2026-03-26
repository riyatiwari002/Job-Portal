import User from "../models/User.js";

export const getUsers = async () => await User.find();

export const blockUser = async (id, isBlocked) => {
  return await User.findByIdAndUpdate(
    id,
    { isBlocked },
    { new: true }
  );
};