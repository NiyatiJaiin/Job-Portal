// DATABASE CONNECTION (MongoDB)

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);  // connecting to MongoDB using URI (stored in .env)
    console.log("mongodb connected successfully");  
  } catch (error) {
    console.log(error);
  }
};
export default connectDB;
