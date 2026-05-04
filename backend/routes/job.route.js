import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { deleteJob, getAdminJobs, getAllJobs, getJobById, postJob, updateJob} from "../controllers/job.controller.js";

const router = express.Router();

router.route("/postjob").post(isAuthenticated, postJob);
router.route("/getalljobs").get(isAuthenticated, getAllJobs);
router.route("/get/:id").get(isAuthenticated, getJobById);
router.route("/getadminjobs").get(isAuthenticated, getAdminJobs);
router.route("/updatejob/:id").put(isAuthenticated, updateJob);
router.route("/deletejob/:id").delete(isAuthenticated, deleteJob);

export default router;
