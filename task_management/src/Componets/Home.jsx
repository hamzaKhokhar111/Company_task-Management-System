import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* 🌟 Navbar */}
      <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center">
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-bold text-blue-600 cursor-pointer"
        >
          Company Portal
        </h1>
        <div className="space-x-4">
          <button
            onClick={() => navigate("/company-login")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all"
          >
            Company Login
          </button>
          <button
            onClick={() => navigate("/company-register")}
            className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all"
          >
            Register Company
          </button>
          <button
            onClick={() => navigate("/employee-login")}
            className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all"
          >
            Employee Login
          </button>
        </div>
      </nav>

      {/* 🏠 Hero Section */}
      <div className="flex flex-col md:flex-row flex-grow items-center justify-between px-10 md:px-20">
        {/* Text Section */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800">
            Manage Your <span className="text-blue-600">Company</span> and{" "}
            <span className="text-green-600">Employees</span> Efficiently
          </h2>
          <p className="text-gray-600 text-lg">
            A smart management system to handle company registrations,
            employee data, and assigned tasks — all from one dashboard.
          </p>

          <div className="space-x-4">
            <button
              onClick={() => navigate("/register")}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all"
            >
              Get Started
            </button>
            <button
              onClick={() => navigate("/company-login")}
              className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-gray-200 transition-all"
            >
              Login Now
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3588/3588658.png"
            alt="Company Management"
            className="w-80 md:w-[400px]"
          />
        </div>
      </div>

      {/* 🌍 Footer */}
      <footer className="bg-white text-center py-4 border-t mt-10">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Company Portal. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
