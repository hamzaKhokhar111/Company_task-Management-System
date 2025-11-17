import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");

  // Agar user login nahi hai → redirect to login
  if (!token || !user) {
    return <Navigate to="/company-login" replace />;
  }

  // Agar user authenticated hai → allow dashboard
  return children;
}
