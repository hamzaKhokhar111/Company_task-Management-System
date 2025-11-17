import express from "express";
import { addEmployee, employeeLogin, getEmployees } from "../Controller/employeeController.js";
import { protect } from "../middleware/authMiddleware.js";
import { companyAuth } from "../middleware/companyAuth.js";

const router = express.Router();

router.post("/add", companyAuth, addEmployee);
router.post("/login",employeeLogin);
router.get("/all-employes", companyAuth ,getEmployees );


export default router;
