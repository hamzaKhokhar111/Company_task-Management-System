import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../Componets/Sidebar";
import Navbar from "../Componets/Navbar";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function CompanyDashboard() {
  const { user } = useContext(AuthContext);
  const companyId = user?.companyId;

  const [stats, setStats] = useState({
    employees: 0,
    tasks: 0,
    pending: 0,
    completed: 0,
  });

  const [loading, setLoading] = useState(true);

  // ✅ FETCH EMPLOYEES COUNT
  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.get(
        "http://localhost:5000/api/employee/all-employes",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return data.employees.length; // count return
    } catch (err) {
      console.log("Employees fetch error:", err);
      return 0;
    }
  };

  // ✅ FETCH TASKS COUNT + STATUS DETAILS
  const fetchTasks = async () => {
    try {
      if (!companyId) return { tasks: 0, pending: 0, completed: 0 };

      const { data } = await axios.get(
        `http://localhost:5000/api/tasks/company/${companyId}`
      );

      const tasks = data.length;
      const pending = data.filter((t) => t.status === "pending").length;
      const completed = data.filter((t) => t.status === "completed").length;

      return { tasks, pending, completed };
    } catch (err) {
      console.log("Tasks fetch error:", err);
      return { tasks: 0, pending: 0, completed: 0 };
    }
  };

  // ✅ MAIN USE EFFECT → FETCH ALL COUNTS
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const employeeCount = await fetchEmployees();
        const taskStats = await fetchTasks();

        setStats({
          employees: employeeCount,
          tasks: taskStats.tasks,
          pending: taskStats.pending,
          completed: taskStats.completed,
        });
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold">Overview</h2>
              <p className="text-sm text-gray-500">
                Quick glance at company activity and tasks.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/company/employees/new"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
              >
                + Add Employee
              </Link>

              <Link
                to="/dashboard/create-task"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
              >
                + Create Task
              </Link>

              <Link
                to="/company/employees"
                className="border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-100 transition"
              >
                All Employees
              </Link>

              <Link
                to="/company/tasks"
                className="border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-100 transition"
              >
                All Tasks
              </Link>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card label="Employees" value={loading ? "..." : stats.employees} />
            <Card label="Tasks" value={loading ? "..." : stats.tasks} />
            <Card label="Pending" value={loading ? "..." : stats.pending} />
            <Card label="Completed" value={loading ? "..." : stats.completed} />
          </div>

          {/* Recent Tasks */}
          <section className="bg-white shadow rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-3">Recent Tasks</h3>
            <p className="text-sm text-gray-500">
              Add your recent tasks component here.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}

// Card Component
function Card({ label, value }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-2xl font-bold mt-2">{value}</div>
    </div>
  );
}
