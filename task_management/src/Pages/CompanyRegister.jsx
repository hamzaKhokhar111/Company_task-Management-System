import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CompanyRegister() {

      const navigate = useNavigate();
  // Step 1: State variables
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
     role: "company", // default role
  });
  ``;


  // Step 2: Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Step 3: Handle form submit
  // Step 3: Handle form submit
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/company/register",
        formData
      );

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (!data?.user) {
        alert("Registration failed. Please check your inputs.");
        return;
      }

      if (data.user.role === "company") {
        navigate("/company-dashboard");
      } else {
        navigate("/employee-dashboard");
      }
    } catch (error) {
      console.error(error); // add this to see real error
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  // Step 4: JSX UI
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleRegister}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Company Registration
        </h2>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-1">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-all duration-200"
        >
          Register
        </button>
        <p className="text-center text-sm text-gray-500 mt-4">
          have already an account?{" "}
          <span
            className="text-blue-600 cursor-pointer hover:underline"
            onClick={() => navigate("/company-login")}
          >
            login here
          </span>
        </p>
      </form>
    </div>
  );
}

export default CompanyRegister;
