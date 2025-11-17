// import Company from "../models/Company.js";
// import Employee from "../models/Employee.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
// import nodemailer from "nodemailer";
import Company from "../Models/Company.js";

// REGISTER COMPANY
export const registerCompany = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await Company.findOne({ email });
    if (existing) return res.status(400).json({ message: "Company already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const company = await Company.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json(company);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// LOGIN COMPANY
export const loginCompany = async (req, res) => {
  try {
    const { email, password } = req.body;
    const company = await Company.findOne({ email });

    if (!company)
      return res.status(404).json({ message: "Company not found" });

    const isMatch = await bcrypt.compare(password, company.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      {  companyId: company._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // 👇 yahan key name user rakh lo frontend ke liye
    res.status(200).json({
      success: true,
      token,
      user: {
        _id: company._id,
        name: company.name,
        email: company.email,
        companyId: company._id, // <-- add this
        role: "company"
      }
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Login failed" });
  }
};


// INVITE EMPLOYEE
// export const inviteEmployee = async (req, res) => {
//   try {
//     const { companyId, employeeEmail, employeeName } = req.body;

//     const password = Math.random().toString(36).slice(-8);
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const employee = await Employee.create({
//       name: employeeName,
//       email: employeeEmail,
//       password: hashedPassword,
//       companyId,
//     });

//     // Send Email
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     const mailOptions = {
//       from: process.env.EMAIL_USER,
//       to: employeeEmail,
//       subject: "You’ve been added to Company Task Manager",
//       text: `Hi ${employeeName}, your login credentials:\nEmail: ${employeeEmail}\nPassword: ${password}`,
//     };

//     await transporter.sendMail(mailOptions);

//     res.status(200).json({ message: "Employee invited successfully", employee });
//   } catch (error) {
//     res.status(500).json({ message: "Invitation failed" });
//   }
// };
