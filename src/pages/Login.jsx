// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // ✅ Check if the logged-in user is admin
      if (email.trim().toLowerCase() === "admin@college.com") {
        navigate("/admin-dashboard");  // ✅ Admin goes to AdminDashboard
      } else {
        navigate("/club-dashboard");   // ✅ Clubs go to ClubDashboard
      }
      
    } catch (err) {
      let errorMessage = "Invalid credentials ❌";
      if (err.code === "auth/user-not-found") {
        errorMessage = "User not found. Please check your email.";
      } else if (err.code === "auth/wrong-password") {
        errorMessage = "Incorrect password. Please try again.";
      }
      setError(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 to-gray-900">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">User Login</h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <input
              type="email"
              placeholder="Username"
              className="w-full py-3 pl-12 pr-4 rounded-full bg-gray-700 text-white focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className="absolute left-4 top-3.5 text-white">
              <i className="fas fa-user"></i>
            </div>
          </div>
          <div className="relative">
            <input
              type="password"
              placeholder="Password"
              className="w-full py-3 pl-12 pr-4 rounded-full bg-gray-700 text-white focus:outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="absolute left-4 top-3.5 text-white">
              <i className="fas fa-lock"></i>
            </div>
          </div>
          {error && <p className="text-red-400 text-center">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 bg-white text-gray-800 font-bold rounded-full hover:bg-gray-300 transition"
          >
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
}
