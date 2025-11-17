import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: "Employee",
    },
  },
  { timestamps: true }
);

// ✅ Safe model creation to prevent OverwriteModelError
const Employee = mongoose.models.Employee || mongoose.model("Employee", employeeSchema);

export default Employee;
