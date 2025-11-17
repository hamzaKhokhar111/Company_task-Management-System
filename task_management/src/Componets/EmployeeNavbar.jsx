import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function EmployeeNavbar() {
  const [open, setOpen] = useState(false); // mobile menu
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/employee-login");
  };

  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left: logo */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-green-400 flex items-center justify-center text-white font-bold">
                CP
              </div>
              <span className="font-semibold text-lg text-gray-800">CompanyPortal</span>
            </Link>
            {/* quick links (hide on very small screens) */}
            <nav className="hidden sm:flex items-center gap-2 ml-6">
              <Link to="/employee-dashboard" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">
                Dashboard
              </Link>
              <Link to="/employee/tasks" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">
                My Tasks
              </Link>
              <Link to="/employee/profile" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">
                Profile
              </Link>
            </nav>
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-4">
            {/* notification icon */}
            <button
              aria-label="notifications"
              className="hidden sm:inline-flex p-2 rounded-md hover:bg-gray-100"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
              </svg>
            </button>

            {/* user box */}
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-medium text-gray-800">{user?.name || "Employee"}</div>
                <div className="text-xs text-gray-500">{user?.email || ""}</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleLogout}
                  className="hidden sm:inline-flex bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-md"
                >
                  Logout
                </button>

                {/* avatar */}
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-medium">
                  {user?.name ? user.name.charAt(0).toUpperCase() : "E"}
                </div>

                {/* mobile menu toggle */}
                <button
                  onClick={() => setOpen((v) => !v)}
                  className="sm:hidden p-2 rounded-md hover:bg-gray-100"
                  aria-label="Open menu"
                >
                  <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {open ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="sm:hidden mt-2 pb-4 border-t border-gray-100">
            <nav className="px-2 space-y-1">
              <Link to="/employee-dashboard" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100">
                Dashboard
              </Link>
              <Link to="/employee/tasks" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100">
                My Tasks
              </Link>
              <Link to="/employee/profile" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100">
                Profile
              </Link>
              <button
                onClick={() => { setOpen(false); handleLogout(); }}
                className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
