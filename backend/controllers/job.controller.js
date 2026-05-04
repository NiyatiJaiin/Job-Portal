// Job Controller for handling job-related operations

import { Job } from "../models/job.model.js";

//for posting a job (for admin)
export const postJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      salary,
      location,
      jobType,
      onSiteRemote,
      experience,
      position,
      companyId,
    } = req.body; // getting all job details from request body
    const userId = req.id; // logged-in recruiter/admin id

    // validation for missing fields
    if (
      !title ||
      !description ||
      !requirements ||
      !salary ||
      !location ||
      !jobType ||
      !onSiteRemote ||
      !experience ||
      !position ||
      !companyId
    ) {
      return res.status(400).json({
        message: "Something is Missing!",
        success: false,
      });
    }

    // creating new job in database
    const job = await Job.create({
      title,
      description,
      requirements: requirements.split(","), // converting requirements string into array
      salary,
      location,
      jobType,
      onSiteRemote,
      experienceLevel: experience, // saving experience with correct field name
      position,
      company: companyId, // linking company with job
      created_by: userId, // recruiter/admin who created the job
    });

    return res.status(200).json({
      message: "New job created successfully",
      job,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//to get all the jobs (for student)
export const getAllJobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || " "; // search keyword from query params

    // search query for title and description
    const query = {
      $or: [
        { title: { $regex: keyword, $options: "i" } }, // case-insensitive
        { description: { $regex: keyword, $options: "i" } },
      ],
    };

    // finding jobs with company + creator details
    const jobs = await Job.find(query)
      .populate({
        path: "company",
      })
      .populate({
        path: "created_by",
      })
      .sort({ createdAt: -1 }); // latest jobs first

    // if no jobs found
    if (!jobs) {
      return res.status(404).json({
        message: "Jobs not found!",
        success: false,
      });
    }
    return res.status(200).json({
      jobs,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//to get job by id (for student)
export const getJobById = async (req, res) => {
  try {
    const jobId = req.params.id; // job id from URL params

    // finding job with applications + creator details
    const job = await Job.findById(jobId)
      .populate({
        path: "applications",
      })
      .populate({
        path: "created_by",
      })
      .sort({ createdAt: -1 });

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

//to get jobs admin created (for admin)
export const getAdminJobs = async (req, res) => {
  try {
    const adminId = req.id; // logged-in admin id

    // finding all jobs created by this admin
    const jobs = await Job.find({ created_by: adminId })
      .populate({
        path: "company",
      })
      .populate({
        path: "created_by",
      })
      .sort({ createdAt: -1 }); // latest jobs first

    // if no jobs found
    if (!jobs) {
      return res.status(404).json({
        message: "Jobs not found!",
        success: false,
      });
    }
    return res.status(200).json({
      jobs,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

// to update job (recruiter)
// UPDATE JOB CONTROLLER
export const updateJob = async (req, res) => {
  try {
    const jobId = req.params.id;

    const {
      title,
      description,
      requirements,
      salary,
      location,
      jobType,
      onSiteRemote,
      experience,
      position,
    } = req.body;

    // find job
    let job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    // update fields
    job.title = title;
    job.description = description;
    job.requirements = requirements;
    job.salary = salary;
    job.location = location;
    job.jobType = jobType;
    job.onSiteRemote = onSiteRemote;
    job.experienceLevel = experience;
    job.position = position;

    await job.save();

    return res.status(200).json({
      success: true,
      message: "Job updated successfully",
      job,
    });
  } catch (error) {
    console.log(error);
  }
};

// TO DELETE A JOB
export const deleteJob = async (req, res) => {
  try {
    const jobId = req.params.id;
    const userId = req.id; // logged in recruiter

    console.log("Deleting job:", jobId);

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    // 🔥 SECURITY: only creator can delete
    if (job.created_by.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await Job.findByIdAndDelete(jobId);

    return res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.log("DELETE JOB ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
