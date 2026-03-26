import * as service from "../services/authService.js";

export const register = async (req, res) => {
  try {
    res.status(201).json(await service.registerUser(req.body));
  } catch (e) {
    res.status(400).json({ msg: e.message });
  }
};

export const login = async (req, res) => {
  try {
    res.status(200).json(await service.loginUser(req.body));
  } catch (e) {
    res.status(400).json({ msg: e.message });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    res.json(await service.forgotPassword(req.body.email));
  } catch (e) {
    res.status(400).json({ msg: e.message });
  }
};

export const verifyOTP = async (req, res) => {
  try {
    res.json(await service.verifyOTP(req.body.email, req.body.otp));
  } catch (e) {
    res.status(400).json({ msg: e.message });
  }
};

export const resetPassword = async (req, res) => {
  try {
    res.json(await service.resetPassword(req.body.email, req.body.otp, req.body.password));
  } catch (e) {
    res.status(400).json({ msg: e.message });
  }
};
