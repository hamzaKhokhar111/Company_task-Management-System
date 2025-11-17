import jwt from "jsonwebtoken";
import Company from "../Models/Company.js";

export const companyAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const company = await Company.findById(decoded.companyId); // 🔥 correct

    
    if (!company) {
      return res.status(401).json({ message: "Invalid token" });
    }

    req.companyId = company._id;  // 🔥 important
    req.company = company;


    // 🔥 SABSE IMPORTANT
    req.user = company;

    next();

  } catch (error) {
    console.log("Auth error:", error);
    res.status(401).json({ message: "Unauthorized" });
  }
};
