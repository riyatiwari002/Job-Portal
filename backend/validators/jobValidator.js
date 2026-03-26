import Joi from "joi";

// ✅ CREATE JOB
export const createJobValidator = (data) => {
  const schema = Joi.object({
    title: Joi.string().min(3).required(),

    description: Joi.string().min(10).required(),

    location: Joi.string().required(),

    salary: Joi.number().min(0).required(),

    jobType: Joi.string()
      .valid("full-time", "part-time", "internship")
      .required(),

    experience: Joi.number().min(0).required(),

    skills: Joi.array()
      .items(Joi.string())
      .required(),
  });

  return schema.validate(data);
};

// ✅ UPDATE JOB
export const updateJobValidator = (data) => {
  const schema = Joi.object({
    title: Joi.string().min(3),

    description: Joi.string().min(10),

    location: Joi.string(),

    salary: Joi.number().min(0),

    jobType: Joi.string()
      .valid("full-time", "part-time", "internship"),

    experience: Joi.number().min(0),

    skills: Joi.array().items(Joi.string()),
  });

  return schema.validate(data);
};

// ✅ FILTER JOBS
export const jobFilterValidator = (query) => {
  const schema = Joi.object({
    keyword: Joi.string().allow(""),
    location: Joi.string().allow(""),
    minSalary: Joi.number(),
    maxSalary: Joi.number(),
    jobType: Joi.string().valid("full-time", "part-time", "internship"),
  });

  return schema.validate(query);
};