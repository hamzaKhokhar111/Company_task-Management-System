// import Employee from "../Models/Employee.js";
import bcrypt from "bcryptjs";
import Employee from "../Models/Employee.js";
import jwt from "jsonwebtoken";

export const addEmployee = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    console.log("the req body in add employee is ",req.body)


    
    const exist = await Employee.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "Employee already exists" });
    }

    const hashPass = await bcrypt.hash(password, 10);

    const employee = await Employee.create({
      name,
      email,
      password: hashPass,
      role,
      companyId: req.companyId,
    });

    res.status(201).json({ message: "Employee added successfully", employee });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const employeeLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    // console.log("Employee login attempt for email:", email);

    const employee = await Employee.findOne({ email });
    console.log("the empole ris , ", employee)
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const isMatch = await bcrypt.compare(password, employee.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: employee._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    // ✅ Return a clean object for frontend
    res.status(200).json({
      success: true,
      token,
      user: {
        _id: employee._id,       // employee ka unique id
        name: employee.name,     // employee name
        email: employee.email,   // employee email
        companyId: employee.companyId, // employee ka associated companyId
        role: "employee"
      }
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    return res.status(500).json({ message: "Login failed", error: error.message });
  }
};



// export const employeeLogin = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const employee = await Employee.findOne({ email });
//     if (!employee) {
//       return res.status(404).json({ message: "Employee not found" });
//     }
//     const isMatch = await bcrypt.compare(password, employee.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: "Invalid credentials" });
//     }
//   // console.log("PASSWORD MATCH:", isMatch);
//     const token = jwt.sign({ id: employee._id }, process.env.JWT_SECRET, {
//       expiresIn: "1d",
//     });

//     return res.status(200).json({
//       message: "Login Successful",
//       employee,
//       token,
//     });
//   } catch (error) {
//         console.error("LOGIN ERROR:", error);  // <-- yeh line error show karegi
//     return res.status(500).json({ message: "Login failed" });
//   }
// };



export const getEmployees = async (req, res) => {
  try {
    const companyId = req.companyId; // logged-in company ka ID
    const employees = await Employee.find({ companyId });

    return res.status(200).json({
      message: "Employees fetched successfully",
      employees,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
};