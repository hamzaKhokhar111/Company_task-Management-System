import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

function EmployeeDashboard() {
  const { user } = useContext(AuthContext);
  const employeeId = user?._id;

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [commentInput, setCommentInput] = useState({});

  // ---------------- Fetch Tasks ----------------
  const fetchTasks = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:5000/api/tasks/employee/${employeeId}`
      );
      setTasks(data);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching tasks:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ---------------- Update Status ----------------
  const updateStatus = async (taskId, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${taskId}/status`,
        { status }
      );
      fetchTasks();
      alert("Status updated!");
    } catch (error) {
      console.log(error);
      alert("Failed to update status!");
    }
  };

  // ---------------- Send Comment ----------------
  const sendComment = async (taskId) => {
    const text = commentInput[taskId]?.trim();
    if (!text) return alert("Comment likho!");

    const commentData = { employeeId, text };

    try {
      await axios.post(
        `http://localhost:5000/api/tasks/${taskId}/comment`,
        commentData
      );
      setCommentInput((prev) => ({ ...prev, [taskId]: "" }));
      fetchTasks();
    } catch (err) {
      console.log("Comment send error:", err);
    }
  };

  if (loading)
    return (
      <h2 className="p-10 text-center text-gray-600 text-xl font-medium">
        Loading tasks...
      </h2>
    );

  return (
    <div className="flex h-screen bg-gray-50">

      {/* ---------------- SIDEBAR ---------------- */}
      <aside className="w-64 bg-gradient-to-b from-blue-600 to-blue-700 text-white min-h-screen hidden md:flex flex-col p-6 shadow-xl">
        <h2 className="text-2xl font-extrabold text-center mb-10 cursor-pointer hover:text-blue-200 transition-colors">
          Employee Panel
        </h2>

        <nav className="space-y-3">
          <p className="py-2 px-3 rounded-lg bg-blue-800 font-semibold shadow">
            Dashboard
          </p>
          <p className="py-2 px-3 rounded-lg hover:bg-blue-500 cursor-pointer transition-all">
            My Tasks
          </p>
          <p className="py-2 px-3 rounded-lg hover:bg-blue-500 cursor-pointer transition-all">
            Profile
          </p>
        </nav>
      </aside>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <div className="flex-1 p-8 overflow-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-800 mb-4 md:mb-0">
            Welcome, {user?.name} 👋
          </h1>
          <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-medium shadow transition-all">
            Logout
          </button>
        </div>

        {/* TASKS LIST */}
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Your Assigned Tasks</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all"
            >
              <h3 className="text-xl font-semibold text-gray-800">{task.title}</h3>
              <p className="text-gray-600 mt-3">{task.description}</p>

              {/* Status */}
              <p className="mt-4">
                <strong>Status:</strong>{" "}
                <span
                  className={`px-3 py-1 rounded-full text-white font-medium text-sm ${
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

              {/* Status Buttons */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-1 rounded-lg transition-all shadow-sm"
                  onClick={() => updateStatus(task._id, "pending")}
                >
                  Pending
                </button>
                <button
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-lg transition-all shadow-sm"
                  onClick={() => updateStatus(task._id, "review")}
                >
                  Review
                </button>
                <button
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded-lg transition-all shadow-sm"
                  onClick={() => updateStatus(task._id, "completed")}
                >
                  Completed
                </button>
              </div>

              {/* ---------------- COMMENTS SECTION ---------------- */}
              <div className="mt-6 border-t pt-4">
                <h4 className="font-semibold text-gray-700 mb-3">Comments</h4>

                {/* Previous Comments */}
                <div className="space-y-3 max-h-36 overflow-y-auto pr-2">
                  {task.comments?.length > 0 ? (
                    task.comments.map((c) => (
                      <div
                        key={c._id}
                        className="bg-gray-100 p-3 rounded-lg text-gray-700 text-sm shadow-sm"
                      >
                        <p className="font-medium">
                          {c.userName}{" "}
                          <span className="text-xs text-gray-500">({c.role})</span>
                        </p>
                        <p className="mt-1">{c.text}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          {new Date(c.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400 italic text-sm">No comments yet.</p>
                  )}
                </div>

                {/* Add New Comment */}
                <div className="mt-4 flex">
                  <input
                    type="text"
                    value={commentInput[task._id] || ""}
                    onChange={(e) =>
                      setCommentInput((prev) => ({
                        ...prev,
                        [task._id]: e.target.value,
                      }))
                    }
                    placeholder="Write a comment..."
                    className="flex-1 border border-gray-300 px-3 py-2 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                  />
                  <button
                    onClick={() => sendComment(task._id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-lg transition-all shadow"
                  >
                    Send
                  </button>
                </div>
              </div>
              {/* -------------------------------------------------- */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
