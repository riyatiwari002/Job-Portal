import Joi from "joi";

// ✅ REGISTER VALIDATION
export const registerValidator = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(30).required(),

    email: Joi.string()
      .email()
      .required(),

    password: Joi.string()
      .min(6)
      .required(),

    role: Joi.string()
      .valid("seeker", "recruiter", "admin")
      .optional(),
  });

  return schema.validate(data);
};

// ✅ LOGIN VALIDATION
export const loginValidator = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  });

  return schema.validate(data);
};

// ✅ FORGOT PASSWORD
export const forgotPasswordValidator = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
  });

  return schema.validate(data);
};

// ✅ RESET PASSWORD
export const resetPasswordValidator = (data) => {
  const schema = Joi.object({
    password: Joi.string().min(6).required(),
    confirmPassword: Joi.ref("password"),
  });

  return schema.validate(data);
};

// ✅ OTP VERIFY
export const otpValidator = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    otp: Joi.string().length(6).required(),
  });

  return schema.validate(data);
};