// Application Controller for handling job applications

import { Application } from "../models/application.model.js";
import { Job } from "../models/job.model.js";

//to apply for a job (for student)
export const applyJob = async (req, res) => {
  try {
    const userId = req.id;  // logged-in student id from auth middleware
    const jobId = req.params.id;  // job id from URL params

    // validation for missing job id
    if (!jobId) {
      return res.status(400).json({
        message: "Job id is required.",
        success: false,
      });
    }

    //check if user has already applied for job
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: userId,
    });
    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this job.",
        success: false,
      });
    }

    //check if job exists or not
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        message: "Job not found!",
        success: false,
      });
    }

    //create a new application
    const newApplication = await Application.create({
      job: jobId,
      applicant: userId,
    });

    job.applications.push(newApplication._id);  // push application id into job applications array
    await job.save();   // save updated job

    return res.status(200).json({
      message: "Job applied successfully.",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//to get all the applied jobs (for student)
export const getAppliedJobs = async (req, res) => {
  try {
    const userId = req.id;  // logged-in student id

    // find all applications of current student
    const application = await Application.find({ applicant: userId })
      .sort({ createdAt: -1 })
      .populate({
        path: "job",
        options: { sort: { createdAt: -1 } },
        populate: {
          path: "company",
          options: { sort: { createdAt: -1 } },
        },
      });

    // if no application found
    if (!application) {
      return res.status(404).json({
        message: "No application",
        success: false,
      });
    }
    return res.status(200).json({
      application,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//to get applicants for a job (for admin)
export const getApplicants = async (req, res) => {
  try {
    const jobId = req.params.id;  // job id from params

    // find job and populate all applications + applicant details
    const job = await Job.findById(jobId).populate({
      path: "applications",
      options: { sort: { createdAt: -1 } },
      populate: {
        path: "applicant",
      },
    });

    // if job not found
    if (!job) {
      return res.status(404).json({
        message: "Job not found!",
        success: false,
      });
    }

    return res.status(200).json({
      job,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//to update status (accepted, rejected or pending) (for admin)
export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;  // getting status from request body
    const applicationId = req.params.id;  // application id from params

    // validation for missing status
    if (!status) {
      return res.status(400).json({
        message: "Status is required",
        success: false,
      });
    }

    //find application by applicantion id
    const application = await Application.findOne({ _id: applicationId });

    // if application not found
    if (!application) {
      return res.status(404).json({
        message: "Application not found!",
        success: false,
      });
    }

    //update the status
    application.status = status.toLowerCase();
    await application.save();   // save updated application

    return res.status(200).json({
      message: "Status updated sucessfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};
