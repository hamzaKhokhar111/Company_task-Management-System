import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const CreateTask = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/tasks/create",
        { title, description },
        {
          headers: { Authorization: "Bearer " + localStorage.getItem("token") },
        }
      );

      console.log("Task created:", res.data);
      alert("Task created successfully!");
      navigate("/company-dashboard");
    } catch (error) {
      console.log(error);
      alert("Error creating task");
    }
  };

  return (
    <>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />

          {/* <Sidebar />

     <Navbar/> */}
          <div className="min-h-screen flex items-center justify-center bg-gray-50 p-5">
            <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg border border-gray-100">
              <h1 className="text-3xl font-bold mb-6 text-gray-800">
                Create New Task
              </h1>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Title */}
                <div>
                  <label className="block mb-1 font-medium text-gray-700">
                    Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 rounded-lg p-3 outline-none transition"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block mb-1 font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 rounded-lg p-3 outline-none transition min-h-[120px]"
                    required
                  />
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-medium shadow-md transition"
                >
                  Create Task
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateTask;
