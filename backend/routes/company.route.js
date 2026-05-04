import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { singleUpload } from "../middlewares/multer.js";
import { deleteCompany, getCompany, getCompanyById, registerCompany, updateCompany,} from "../controllers/company.controller.js";

const router = express.Router();

router.route("/registercompany").post(isAuthenticated, registerCompany);
router.route("/getcompany").get(isAuthenticated, getCompany);
router.route("/getcompany/:id").get(isAuthenticated, getCompanyById);
router.route("/updatecompany/:id").put(isAuthenticated, singleUpload, updateCompany);
router.route("/deletecompany/:id").delete(isAuthenticated, deleteCompany);

export default router;
