import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
  name: String,
  description: String,
  website: String,
  logo: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

export default mongoose.model("Company", companySchema);
