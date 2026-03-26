import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";
import { generateOTP } from "../utils/otpGenerator.js";
import { sendEmail } from "../utils/sendEmail.js";
import { OTP_EXPIRY_MINUTES } from "../utils/constants.js";

export const registerUser = async (data) => {
  const hashed = await bcrypt.hash(data.password, 10);
  const user = await User.create({ ...data, password: hashed });
  return { user, token: generateToken(user) };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");
  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid credentials");
  return { user, token: generateToken(user) };
};

export const forgotPassword = async (email) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("No account with this email");

  const otp = generateOTP();
  const expiry = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

  user.otp = otp;
  user.otpExpiry = expiry;
  await user.save();

  await sendEmail({
    to: email,
    subject: "HireHub — Password Reset OTP",
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:auto;padding:32px;border-radius:12px;border:1px solid #e5e7eb">
        <h2 style="color:#4f46e5;margin-bottom:8px">Password Reset</h2>
        <p style="color:#6b7280">Use the OTP below to reset your password. It expires in <strong>${OTP_EXPIRY_MINUTES} minutes</strong>.</p>
        <div style="font-size:36px;font-weight:bold;letter-spacing:8px;color:#111827;text-align:center;padding:24px 0">${otp}</div>
        <p style="color:#9ca3af;font-size:12px">If you didn't request this, ignore this email.</p>
      </div>
    `,
  });

  return { message: "OTP sent to email" };
};

export const verifyOTP = async (email, otp) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");
  if (!user.otp || user.otp !== otp) throw new Error("Invalid OTP");
  if (user.otpExpiry < new Date()) throw new Error("OTP expired");
  return { message: "OTP verified", valid: true };
};

export const resetPassword = async (email, otp, newPassword) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");
  if (!user.otp || user.otp !== otp) throw new Error("Invalid OTP");
  if (user.otpExpiry < new Date()) throw new Error("OTP expired");

  user.password = await bcrypt.hash(newPassword, 10);
  user.otp = undefined;
  user.otpExpiry = undefined;
  await user.save();

  return { message: "Password reset successful" };
};
