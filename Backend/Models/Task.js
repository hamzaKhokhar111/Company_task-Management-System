import mongoose from "mongoose";

// Comment subdocument
const commentSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false } // comments array me extra _id na aaye
);

// Task schema
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "in-progress", "review", "completed"],
      default: "pending",
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
    },
    comments: [commentSchema],
  },
  { timestamps: true } // createdAt & updatedAt automatically
);

// const Task = mongoose.model("Task", taskSchema);
const Task = mongoose.models.Task || mongoose.model("Task", taskSchema);
export default Task;
