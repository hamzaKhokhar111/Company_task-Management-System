import React, { createContext, useState, useEffect } from "react";

// Step 1: Create Context
export const  AuthContext = createContext();

// Step 2: Create Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // company ya employee data
  const [loading, setLoading] = useState(true);

  // Step 3: Check if user already logged in (from localStorage)
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    try {
      if (storedUser && storedUser !== "undefined" && storedUser !== "null") {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error("Error parsing user data:", err);
      localStorage.removeItem("user"); // agar data galat ho to clean kr do
    } finally {
      setLoading(false);
    }
  }, []);

  // Step 4: Function to login user and save to storage
  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);
  };

  // Step 5: Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
