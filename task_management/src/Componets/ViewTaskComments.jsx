import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

function ViewTaskComments() {
  const [tasks, setTasks] = useState([]);
  const { user } = useContext(AuthContext);

  const companyId = user?._id; // ✔ company ka ID from JWT login

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/tasks/company/${companyId}`
      );
      setTasks(res.data);
    } catch (err) {
      console.log("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-5">All Task Comments 📝</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white shadow-md rounded-xl p-5 border"
          >
            {/* Task Title & Description */}
            <h2 className="text-xl font-bold">{task.title}</h2>
            <p className="text-gray-700 mt-1">{task.description}</p>

            {/* Task Status */}
            <p className="mt-2">
              <strong>Status:</strong>{" "}
              <span
                className={`px-3 py-1 rounded-full text-white ${
                  task.status === "pending"
                    ? "bg-yellow-500"
                    : task.status === "review"
                    ? "bg-blue-500"
                    : "bg-green-600"
                }`}
              >
                {task.status}
              </span>
            </p>

            {/* ------------------ COMMENTS SECTION ------------------ */}
            <div className="mt-4 border-t pt-3">
              <h3 className="font-semibold text-lg mb-2">Comments:</h3>

              <div className="max-h-40 overflow-y-auto space-y-2">
                {task.comments && task.comments.length > 0 ? (
                  task.comments.map((c, index) => (
                    <div
                      key={index}
                      className="bg-gray-100 p-2 rounded text-sm border"
                    >
                      <p className="text-gray-800">{c.text}</p>

                      <p className="text-xs text-gray-500 mt-1">
                        <strong>{c.employeeName || "Employee"}:</strong>{" "}
                        {new Date(c.createdAt).toLocaleString()}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">
                    No comments on this task yet.
                  </p>
                )}
              </div>
            </div>

            {/* --------------------------------------------------- */}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewTaskComments;
