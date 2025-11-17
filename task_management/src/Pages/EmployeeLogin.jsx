import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function EmployeeLogin() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

 const handleLogin = async (e) => {
  e.preventDefault();

  setMsg("");

  try {
    const { data } = await axios.post(
      "http://localhost:5000/api/employee/login",
      { email, password }
    );

    // Validate response
    if (!data?.user || !data?.token) {
      setMsg("Invalid server response");
      return;
    }

    // Save token + user in AuthContext + localStorage
    login(data.user, data.token);

    alert("Employee Login Successful!");
    navigate("/employee-dashboard");

  } catch (error) {
    console.log(error);
    setMsg(error.response?.data?.message || "Invalid credentials");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Employee Login
        </h2>

        {msg && (
          <p className="text-center text-red-600 mb-2 bg-red-100 p-2 rounded">
            {msg}
          </p>
        )}

        <form onSubmit={handleLogin} className="flex flex-col space-y-4">
          <input
            type="email"
            placeholder="Enter email"
            className="border border-gray-300 rounded-lg p-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter password"
            className="border border-gray-300 rounded-lg p-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 font-semibold"
          >
            Login
          </button>
        </form>

        <div className="text-center mt-4">
            <p className="text-gray-600">if you've  not an  account?</p>
            <button
              onClick={() => navigate("/company/employees/new")}
              className="mt-1 text-blue-600 font-semibold hover:underline"
            >
              Sogn Up Here
            </button>
          </div>

      </div>
    </div>
  );
}
