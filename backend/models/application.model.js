//APPLICATION SCHEMA (MODEL)

import mongoose from "mongoose";

//stores job applications submitted by students for different jobs
const applicationSchema = new mongoose.Schema(
  {
    // stores the job ID for which user applied
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    // stores the user ID of applicant (student)
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true },
);

export const Application = mongoose.model("Application", applicationSchema);  // creating Application model
