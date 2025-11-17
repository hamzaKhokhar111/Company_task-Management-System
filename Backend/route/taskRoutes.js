import express from "express";
import { addComment, assignTask, createTask, getTasksByCompany, getTasksByEmployee, updateTaskStatus } from "../Controller/taskController.js";
import { companyAuth } from "../middleware/companyAuth.js";

// import { protect } from "../middleware/authMiddleware.js"; // optional, if JWT auth

const router = express.Router();

// Create new task (Company)
router.post("/create", companyAuth, createTask);

// Assign task to employee (Company)
router.put("/:id/assign",companyAuth,  assignTask);

// Get all tasks of a company (Company)
router.get("/company/:companyId",  getTasksByCompany);

// Get all tasks of an employee (Employee)
router.get("/employee/:employeeId",  getTasksByEmployee);

// Update task status (Employee)
router.put("/:id/status", updateTaskStatus);

router.post("/:id/comment",  addComment);

// Add comment to task (Employee)
// router.post("/:id/comment",  addComment);

export default router;
