// src/pages/Signup.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/club-dashboard");
    } catch (err) {
      let errorMessage = "Signup failed ❌";
      if (err.code === "auth/email-already-in-use") {
        errorMessage = "This email is already in use. Please try another one.";
      } else if (err.code === "auth/weak-password") {
        errorMessage = "Password is too weak. Please use at least 6 characters.";
      } else if (err.code === "auth/invalid-email") {
        errorMessage = "The email format is invalid. Please check again.";
      }
      setError(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 to-gray-900">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">User Signup</h2>
        <form onSubmit={handleSignup} className="space-y-6">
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
            SIGNUP
          </button>
        </form>
      </div>
    </div>
  );
}
