import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { applyJob, getApplicants, getAppliedJobs, updateStatus } from "../controllers/application.controller.js";

const router = express.Router();

router.route("/applyjob/:id").get(isAuthenticated, applyJob);
router.route("/getappliedjobs").get(isAuthenticated, getAppliedJobs);
router.route("/:id/getapplicant").get(isAuthenticated, getApplicants);
router.route("/status/:id/update").post(isAuthenticated, updateStatus);

export default router;
