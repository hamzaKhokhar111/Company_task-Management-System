import React from "react";
import { Link, useLocation, useParams } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

   const { taskId } = useParams();
  const links = [
    { to: "/company-dashboard", label: "Overview" },
    { to: "/company/employees", label: "Employees" },
    { to: "/company/tasks", label: "Tasks" },
      { to:`/company/comments`, label: "View Comments" },  // ⭐ NEW
    { to: "/company/settings", label: "Settings" },
    
  ];

  return (
    <aside className="w-64 bg-blue-600 text-white min-h-screen hidden md:flex flex-col p-6">
      <h2 className="text-2xl font-bold mb-6 text-center cursor-pointer">
        Company Panel
      </h2>

      <nav className="flex-1 space-y-2">
        {links.map((link) => {
          const active = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`block px-4 py-2 rounded-md transition-colors ${
                active ? "bg-blue-800 font-semibold" : "hover:bg-blue-500"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 text-sm text-blue-100">
        <div className="mb-2">Quick actions:</div>
        <Link
          to="/company/employees"
          className="block text-blue-50 hover:underline mb-1"
        >
          Manage Employees
        </Link>
        <Link to="/company/tasks" className="block text-blue-50 hover:underline">
          Manage Tasks
        </Link>
      </div>
    </aside>
  );
}
