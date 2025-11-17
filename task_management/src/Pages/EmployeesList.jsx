import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import Sidebar from "../Componets/Sidebar";
import Navbar from "../Componets/Navbar";

export default function EmployeesList() {
  const { user } = useContext(AuthContext);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get(
          "http://localhost:5000/api/employee/all-employes",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setEmployees(data.employees);
      } catch (error) {
        console.log("Error fetching employees:", error);
      }
    };

    fetchEmployees();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-8">
          <h1 className="text-3xl font-bold mb-8 text-gray-800">
            All Employees
          </h1>

          {/* Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {employees.map((emp) => (
              <div
                key={emp._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all border border-gray-100 p-6"
              >
                {/* Header */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 text-white flex items-center justify-center text-2xl font-bold shadow-md">
                    {emp.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {emp.name}
                    </h3>
                    <p className="text-gray-500">{emp.email}</p>
                  </div>
                </div>

                {/* Info Section */}
                <div className="mt-5 space-y-2 text-gray-700">
                  <p>
                    <span className="font-semibold text-gray-800">Role:</span>{" "}
                    {emp.role}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-800">
                      Employee ID:
                    </span>{" "}
                    {emp._id}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-800">Joined:</span>{" "}
                    {new Date(emp.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {employees.length === 0 && (
            <p className="text-gray-600 mt-10 text-center text-lg">
              No employees found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
