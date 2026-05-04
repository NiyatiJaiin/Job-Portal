//COMPANY SCHEMA (MODEL)

import mongoose from "mongoose";

//stores all company details created by recruiters/admin users

const companySchema = new mongoose.Schema(
  {
    company_name: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
    },
    website: {
      type: String,
    },
    location: {
      type: String,
    },
    logo: {
      type: String, //URL to company logo will be added
    },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

export const Company = mongoose.model("Company", companySchema);
