import React from "react";
import Sidebar from "../Componets/Sidebar";
import Navbar from "../Componets/Navbar";
import TaskAssign from "../Componets/TaskAssign";
import { useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";
import { use } from "react";

function TaskPage() {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);

  //  console.log("Task in Task PAge ,", tasks)
  const { user } = useContext(AuthContext);
  const companyId = user.companyId;
  // console.log("the current  company  is ", companyId);

  const fetchTasks = async () => {
    try {
      if (!companyId) return; // safety check
      const res = await axios.get(
        `http://localhost:5000/api/tasks/company/${companyId}`
      );

      setTasks(res.data);
    } catch (error) {
      console.error(error);
    }
  };
  // console.log("the empooer id is here ", companyId  )
  // console.log("resposen is here .. ",tasks)

  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem("token"); // JWT token
      console.log("jwt token is here of empolle is , ", token)
      const res = await axios.get("http://localhost:5000/api/employee/all-employes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmployees(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchEmployees();
  }, []);


  // console.log("The nnumbwer of Empolyye in TAsk fetched is  ", employees)
return (
  <>
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">
      
      {/* Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">

        {/* Navbar */}
        <Navbar />

        {/* Page Content Wrapper */}
        <div className="p-8">

          {/* Page Title */}
          <h1 className="text-4xl font-extrabold text-gray-800 mb-8 tracking-tight">
            Task Management
          </h1>

          {/* Inner Card Box */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8
                          hover:shadow-2xl transition-all duration-300">
            
            <TaskAssign
              tasks={tasks}
              employees={employees.employees}
              refreshTasks={fetchTasks}
            />
          </div>

        </div>
      </div>

    </div>
  </>
);

}

export default TaskPage;
