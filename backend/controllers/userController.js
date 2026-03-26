import * as service from "../services/userService.js";

export const getUsers = async (req, res) => {
  res.json(await service.getUsers());
};

export const blockUser = async (req, res) => {
  try {
    const { isBlocked } = req.body;

    const user = await service.blockUser(req.params.id, isBlocked);

    res.status(200).json({
      message: isBlocked
        ? "User blocked successfully"
        : "User unblocked successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};