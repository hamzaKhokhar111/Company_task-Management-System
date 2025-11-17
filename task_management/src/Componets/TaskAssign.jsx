import React, { useState, useEffect } from "react";
import axios from "axios";

const TaskAssign = ({ tasks, employees, refreshTasks }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState("");

  // console.log("Task is final is ", tasks);
  // console.log("Employee is final is ", employees);

  // Open modal
  const openModal = (task) => {
    setSelectedTask(task);
    setSelectedEmployee(""); // reset dropdown
    setShowModal(true);
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedTask(null);
  };

  // Assign Task API Call
 // Assign Task API Call
const handleAssign = async () => {
  if (!selectedEmployee) {
    return alert("Please select an employee!");
  }

  try {
    // JWT token from localStorage
    const token = localStorage.getItem("token");
    if (!token) return alert("You are not logged in!");

    // PUT request to assign task
    const res = await axios.put(
      `http://localhost:5000/api/tasks/${selectedTask._id}/assign`,
      { employeeId: selectedEmployee },
      {
        headers: {
          Authorization: `Bearer ${token}`, // 🔑 send token for middleware
        },
      }
    );

    alert(res.data.message); // Task assigned & email sent
    closeModal();
    refreshTasks(); // Refresh task list

  } catch (error) {
    console.error("Task assignment error:", error);

    // Detailed error message
    if (error.response) {
      // Backend responded with error
      alert(error.response.data.message || "Task assignment failed!");
    } else if (error.request) {
      // No response from backend
      alert("No response from server. Please try again.");
    } else {
      // Other errors
      alert("Error: " + error.message);
    }
  }
};

  return (
    <div className="p-6">

  {/* Heading */}
  <h2 className="text-3xl font-extrabold text-gray-800 mb-6 tracking-tight">
    Tasks List
  </h2>

  {/* Table Wrapper */}
  <div className="overflow-x-auto rounded-2xl shadow-lg border border-gray-200 bg-white">
    <table className="min-w-full text-sm">
      <thead className="bg-gray-50 text-gray-700">
        <tr>
          <th className="py-3 px-4 border-b font-semibold text-left">Title</th>
          <th className="py-3 px-4 border-b font-semibold text-left">Status</th>
          <th className="py-3 px-4 border-b font-semibold text-left">Assigned To</th>
          <th className="py-3 px-4 border-b font-semibold text-center">Action</th>
        </tr>
      </thead>

      <tbody>
        {tasks.map((task) => (
          <tr
            key={task._id}
            className="hover:bg-gray-50 transition-all duration-200"
          >
            <td className="py-3 px-4 border-b text-gray-800">{task.title}</td>

            <td className="py-3 px-4 border-b capitalize">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  task.status === "completed"
                    ? "bg-green-100 text-green-700"
                    : task.status === "inprogress"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {task.status}
              </span>
            </td>

            <td className="py-3 px-4 border-b text-gray-700">
              {task.assignedTo ? (
                <span className="font-medium">{task.assignedTo.name}</span>
              ) : (
                <span className="text-gray-400 italic">Not Assigned</span>
              )}
            </td>

            <td className="py-3 px-4 border-b text-center">
              <button
                onClick={() => openModal(task)}
                className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg
                           transition-all duration-200 shadow-sm hover:shadow"
              >
                Assign
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  {/* Modal */}
  {showModal && (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-96 border border-gray-100">

        <h3 className="text-2xl font-bold mb-4 text-gray-800">Assign Task</h3>

        <p className="mb-4 text-gray-600">
          Task:{" "}
          <span className="font-semibold text-gray-900">
            {selectedTask.title}
          </span>
        </p>

        <select
          value={selectedEmployee}
          onChange={(e) => setSelectedEmployee(e.target.value)}
          className="w-full border rounded-lg p-2 mb-5 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        >
          <option value="">Select Employee</option>
          {employees.map((emp) => (
            <option key={emp._id} value={emp._id}>
              {emp.name}
            </option>
          ))}
        </select>

        <div className="flex justify-end space-x-3">

          <button
            onClick={closeModal}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded-lg
                       transition-all duration-200"
          >
            Cancel
          </button>

          <button
            onClick={handleAssign}
            className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg
                       shadow-sm hover:shadow transition-all duration-200"
          >
            Assign
          </button>
        </div>
      </div>
    </div>
  )}
</div>

  );
};

export default TaskAssign;
