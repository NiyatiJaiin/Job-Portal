// Company Controller for handling company-related operations

import { Company } from "../models/company.model.js";
import { Job } from "../models/job.model.js";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

//to register company
export const registerCompany = async (req, res) => {
  try {
    const { companyName } = req.body; // getting company name from request body

    // validation for empty company name
    if (!companyName) {
      return res.status(400).json({
        message: "Company Name is Required.",
        success: false,
      });
    }

    let company = await Company.findOne({ company_name: companyName }); // checking if same company already exists
    if (company) {
      return res.status(400).json({
        message: "You can't register same company.",
        success: false,
      });
    }

    // creating new company
    company = await Company.create({
      company_name: companyName,
      user_id: req.id, // logged-in recruiter id
    });

    return res.status(201).json({
      message: "Company registered successfully.",
      company,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//to get all the companies created by logged in user
export const getCompany = async (req, res) => {
  try {
    const userId = req.id; //userid of the peron who is logged in
    const companies = await Company.find({ user_id: userId }); //return arrays of the companies

    // if no companies found
    if (!companies) {
      return res.status(404).json({
        message: "Companies not found!",
        success: false,
      });
    }

    return res.status(200).json({
      companies,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//to get company by id
export const getCompanyById = async (req, res) => {
  try {
    const companyId = req.params.id; // company id from URL params
    const company = await Company.findById(companyId); // finding company using id

    // if company not found
    if (!company) {
      return res.status(404).json({
        message: "Company not found!",
        success: false,
      });
    }

    return res.status(200).json({
      company,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//for updating company information
export const updateCompany = async (req, res) => {
  try {
    console.log(" UPDATE COMPANY HIT");
    console.log("Params ID:", req.params.id);
    console.log("Body:", req.body);
    console.log("File:", req.file);
    const { name, description, website, location } = req.body; // getting updated values from request body
    const file = req.file; // uploaded logo file from multer

    let logo;

    // cloudinary
    // upload logo to cloudinary only if file exists
    if (file) {
      console.log(" Uploading to Cloudinary...");
      const fileUri = getDataUri(file); // convert file buffer into usable URI
      const cloudResponse = await cloudinary.uploader.upload(fileUri.content); // upload image to cloudinary
      console.log(" Cloudinary Response:", cloudResponse);

      logo = cloudResponse.secure_url; // secure image URL from cloudinary
    }

    // data to update in database
    const updateData = {
      company_name: name,
      description,
      website,
      location,
    };

    // only update logo if new logo is uploaded
    if (logo) {
      updateData.logo = logo;
    }
    console.log(" Updating DB with:", updateData);
    // updating company details by company id
    const company = await Company.findByIdAndUpdate(req.params.id, updateData, {
      returnDocument: "after", // return updated document after update
    });
     console.log(" Updated Company:", company);

    // if company not found
    if (!company) {
      return res.status(404).json({
        message: "Company not found.",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Company information updated.",
      success: true,
    });
  } catch (error) {
    console.log(" UPDATE COMPANY ERROR:", error);
  }
};

// TO DELETE A COMPANY

export const deleteCompany = async (req, res) => {
  try {
    const companyId = req.params.id;
    const userId = req.id;

    console.log("Deleting company:", companyId);

    const company = await Company.findById(companyId);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    // ✅ FIXED FIELD NAME
    if (company.user_id.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // ✅ delete related jobs safely
    await Job.deleteMany({ company: companyId });

    // ✅ delete company
    await Company.findByIdAndDelete(companyId);

    return res.status(200).json({
      success: true,
      message: "Company and related jobs deleted",
    });
  } catch (error) {
    console.log("DELETE COMPANY ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};