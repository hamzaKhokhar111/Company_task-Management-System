import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import CompanyRoute from "./route/CompanyRoute.js";
import employeeRoute from "./route/employeeRoutes.js"
import taskRoutes from "./route/taskRoutes.js"



dotenv.config();
connectDB();
const app = express();
app.use(express.json());
app.use(cors());

// ROUTES
app.use("/api/company", CompanyRoute);
app.use("/api/employee", employeeRoute);
app.use("/api/tasks",taskRoutes)

app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
