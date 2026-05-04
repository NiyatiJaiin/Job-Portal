import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js"
import companyRoute from "./routes/company.route.js"
import jobRoute from "./routes/job.route.js"
import applicationRoute from "./routes/application.route.js"

dotenv.config({});

const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const corsOptions = {
  origin: "http://localhost:5173",
  credentials: true,
};
app.use(cors(corsOptions));
// middleware end

const PORT = process.env.Port || 3000;

//all api`s
app.use("/api/v1/user", userRoute); 
// "http://localhost:8000/api/v1/user/register"
// "http://localhost:8000/api/v1/user/login"
// "http://localhost:8000/api/v1/user/profile/update"
app.use("/api/v1/company", companyRoute); 
// "http://localhost:8000/api/v1/company/register"
// "http://localhost:8000/api/v1/company/get"
// "http://localhost:8000/api/v1/company/get/:id"
// "http://localhost:8000/api/v1/company/update/:id"
app.use("/api/v1/job", jobRoute); 
// "http://localhost:8000/api/v1/job/postjob"
// "http://localhost:8000/api/v1/job/getalljobs"
// "http://localhost:8000/api/v1/job/get/:id"
// "http://localhost:8000/api/v1/job/getadminjobs"
app.use("/api/v1/application", applicationRoute); 
// "http://localhost:8000/api/v1/application/applyjob/:id"
// "http://localhost:8000/api/v1/application/getappliedjobs"
// "http://localhost:8000/api/v1/application/:id/getapplicant"
// "http://localhost:8000/api/v1/application/updatestatus/:id"

app.listen(PORT, () => {
  connectDB();  // connect database when server starts
  console.log(`Server running at port ${PORT}`);
});
