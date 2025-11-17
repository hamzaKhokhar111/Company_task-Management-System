import React, { useState } from "react";
import Sidebar from "../Componets/Sidebar";
import Navbar from "../Componets/Navbar";
import { useNavigate } from "react-router-dom";


export default function AddEmployee() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMsg("");

    try {
      const res = await fetch("http://localhost:5000/api/employee/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg(data.message || "Error occurred");
      } else {
        setMsg("Employee added successfully!");
        setForm({ name: "", email: "", password: "", role: "" });
      }
    } catch (error) {
      setMsg("Something went wrong");
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-6 max-w-2xl mx-auto bg-white shadow rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Add New Employee</h2>

          {msg && (
            <div className="mb-4 text-center p-2 bg-blue-100 text-blue-700 rounded">
              {msg}
            </div>
          )}

          <form onSubmit={submitHandler} className="space-y-4">

            <div>
              <label className="font-medium block">Employee Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border px-3 py-2 rounded mt-1"
              />
            </div>

            <div>
              <label className="font-medium block">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border px-3 py-2 rounded mt-1"
              />
            </div>

            <div>
              <label className="font-medium block">Temporary Password</label>
              <input
                type="text"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full border px-3 py-2 rounded mt-1"
                placeholder="e.g. emp12345"
              />
            </div>

            <div>
              <label className="font-medium block">Role (Optional)</label>
              <input
                type="text"
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded mt-1"
                placeholder="Developer / Manager"
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              {loading ? "Adding..." : "Add Employee"}
            </button>
          </form>

            <div className="text-center mt-4">
            <p className="text-gray-600">Already have an account?</p>
            <button
              onClick={() => navigate("/employee-login")}
              className="mt-1 text-blue-600 font-semibold hover:underline"
            >
              Login Here
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
