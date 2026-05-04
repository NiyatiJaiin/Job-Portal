import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();  // load environment variables from .env file

// configuring cloudinary using credentials stored in .env file

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,  // cloudinary cloud account name
  api_key: process.env.API_KEY,  // cloudinary API key
  api_secret: process.env.API_SECRET,  // cloudinary secret key
});

export default cloudinary;  