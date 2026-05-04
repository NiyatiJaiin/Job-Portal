//User Controller for handling user-related operations

import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

//for registration
export const register = async (req, res) => {
  try {
    const { fullname, email, phoneNumber, password, role } = req.body;  // getting user details from frontend

    // checking if all required fields are filled
    if (!fullname || !email || !phoneNumber || !password || !role) {
      return res.status(400).json({
        message: "Something is Missing !",
        success: false,
      });
    }

    //cloudinary profile photo upload
    const file = req.file;  // uploaded image file
    let cloudResponse;

    // if file exists, upload it to cloudinary
    if (file) {
      const fileUri = getDataUri(file);  // convert file into usable URI
      cloudResponse = await cloudinary.uploader.upload(fileUri.content);
    }

    // checking if user already exists with same email
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "User already exists with this email",
        success: false,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);  // hashing password before saving for security

    // creating new user in database
    await User.create({
      fullname,
      email,
      phoneNumber,
      password: hashedPassword,
      role,
      profile: {
        profilePhoto: cloudResponse?.secure_url || " ",
      },  // nested profile object
    });

    return res.status(201).json({
      message: "Account created successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

// for login
export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;  // getting login data from frontend

    // validation check
    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Something is Missing !",
        success: false,
      });
    }

    let user = await User.findOne({ email });   // finding user using email

    // if user not found
    if (!user) {
      return res.status(400).json({
        message: "Incorrect email or password",
        success: false,
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);  // comparing entered password with hashed password

    if (!isPasswordMatch) {
      return res.status(400).json({
        message: "Incorrect email or password",
        success: false,
      });
    }

    //checking if role is correct
    if (role !== user.role) {
      return res.status(400).json({
        message: "Account doesn't exist with current role ",
        success: false,
      });
    }

    // JWT TOKEN GENERATION
    const tokenData = {
      userId: user._id,
    };
    // creating token valid for 1 day
    const token = jwt.sign(tokenData, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });

    // sending only required safe user data
    user = {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };

    // saving token inside browser cookie
    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "Strict",
      })
      .json({
        message: `Welcome Back ${user.fullname}`,
        user,
        success: true,
      });
  } catch (error) {
    console.log(error);
  }
};

//for logout
export const logout = async (req, res) => {
  try {
    // removing token cookie by setting maxAge to 0
    return res.status(200).cookie("token", "", { maxAge: 0 }).json({
      message: "Logged out successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//for updating profile
export const updateProfile = async (req, res) => {
  try {
    const { fullname, email, phoneNumber, bio, skills } = req.body;  // getting updated fields from frontend

    const file = req.file;  // uploaded resume file

    //cloudinary resume upload 

    let cloudResponse;

    // if resume file exists, upload to cloudinary
    if (file) {
      const fileUri = getDataUri(file);
      cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
        resource_type: "image",
        folder: "resumes",
        type: "upload",
        access_mode: "public",
      });
    }

    // converting comma-separated skills into array
    let skillsArray;
    if (skills) {
      skillsArray = skills.split(",");
    }
    const userId = req.id; //come from autentication middleware

    let user = await User.findById(userId);  // finding logged-in user
    if (!user) {
      return res.status(400).json({
        message: "User not found!",
        success: false,
      });
    }

    //updating data
    if (fullname) user.fullname = fullname;
    if (email) user.email = email;
    if (phoneNumber) user.phoneNumber = phoneNumber;
    if (bio) user.profile.bio = bio;
    if (skills) user.profile.skills = skillsArray;

    // updating resume details if file uploaded
    if (cloudResponse) {
      user.profile.resume = cloudResponse.secure_url; //save the cloudinary url
      user.profile.resumeOriginalName = file.originalname; //save the original file name
    }

    await user.save();  // saving updated user data

    user = {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };

    return res.status(200).json({
      message: "Profile updated successfully.",
      user,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};
