import Task from "../models/Task.js";
import Employee from "../models/Employee.js";
import { sendEmail } from "../utils/sendEmail.js";

// 1️⃣ Create Task (Company)
export const createTask = async (req, res) => {
  try {
    const { title, description} = req.body;
    // console.log("Task created by company is ", req.companyId);

    const task = await Task.create({
      title,
      description,
      companyId:req.companyId,
      status: "pending",
    });
    // console.log("task is created is : ", task)

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: "Task creation failed", error });
  }
};

// 2️⃣ Assign Task to Employee
export const assignTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    console.log("the task id is ", req.params.id)
    if (!task) return res.status(404).json({ message: "Task not found" });

    const { employeeId } = req.body;

    const employee = await Employee.findById(employeeId);
    if (!employee) {
      clg("Employee not found for id:", employeeId);
      return res.status(404).json({ message: "Employee not found" });
    }

    // Assign task
    task.assignedTo = employeeId;
    await task.save();

    // Send email
    await sendEmail(
      employee.email,
      "New Task Assigned",
      `
        <h2>Hello ${employee.name},</h2>
        <p>You have been assigned a new task.</p>
        <p><strong>Task Title:</strong> ${task.title}</p>
        <p><strong>Description:</strong> ${task.description}</p>
        <p>Please check your dashboard.</p>
      `
    );

    res.status(200).json({ message: "Task assigned & email sent", task });
  } catch (error) {
    console.log("Error during assih=ging task ,", error)
    res.status(500).json({ message: "Task assignment failed", error });
  }
};

// 3️⃣ Get Tasks by Company
export const getTasksByCompany = async (req, res) => {
  try {
    const tasks = await Task.find({ companyId: req.params.companyId }).populate("assignedTo", "name email");
    // clg("Tasks fetched: ", tasks);
    // console.log("Tasks fetched: ", tasks);
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tasks", error });
  }
};

// 4️⃣ Get Tasks by Employee
export const getTasksByEmployee = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.params.employeeId }).populate("companyId", "name email");
    // clg("Tasks fetched for employee: ", tasks);
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tasks", error });
  }
};

// 5️⃣ Update Task Status
export const updateTaskStatus = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    const { status } = req.body;
    task.status = status;
    await task.save();

    res.status(200).json({ message: "Task status updated", task });
  } catch (error) {
    res.status(500).json({ message: "Failed to update status", error });
  }
};

// 6️⃣ Add Comment
// 6️⃣ Add Comment
export const addComment = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const { employeeId, text } = req.body;

    if (!employeeId || !text.trim()) {
      return res.status(400).json({ message: "Invalid comment" });
    }

    const comment = {
      employeeId,
      text,
      createdAt: new Date(),
    };

    task.comments.push(comment);
    await task.save();

    res.status(200).json({
      message: "Comment added successfully",
      task
    });
  } catch (error) {
    res.status(500).json({ message: "Error adding comment", error });
  }
};

