import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/company-login");
  };

  return (
    <header className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between rounded-b-2xl">
      
      {/* Left: Logo / Dashboard */}
      <div className="flex items-center gap-4">
        <button
          className="md:hidden p-2 rounded-md bg-gray-100 hover:bg-gray-200 transition-all"
          onClick={() => {
            // Sidebar toggle for small screens (placeholder)
          }}
        >
          ☰
        </button>

        <h1
          onClick={() => navigate("/company-dashboard")}
          className="text-xl font-bold text-blue-600 hover:text-blue-700 cursor-pointer transition-colors"
        >
          Company Dashboard
        </h1>
      </div>

      {/* Right: User Info & Logout */}
      <div className="flex items-center gap-6">
        <div className="text-sm text-gray-600">
          Welcome,{" "}
          <span className="font-semibold text-gray-800">
            {user?.name || "User"}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium shadow-md transition-all"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
