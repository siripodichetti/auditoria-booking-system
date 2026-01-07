import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase"; // Make sure `auth` is properly exported from `firebase.js`
import { useNavigate } from "react-router-dom";

export default function ClubLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);  // To show loading state while logging in
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/club-dashboard");  // Redirect to the dashboard after successful login
    } catch (err) {
      setError("Login failed ❌. Please check your credentials.");
      console.error("Login Error:", err.message);  // Log error to console for better debugging
    } finally {
      setLoading(false);  // Reset loading state after login attempt
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="white-layout-box"> {/* Use the same white-layout-box class as in AdminLogin */}
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">CLUB LOGIN</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="email"
            placeholder="Club Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="submit"
            disabled={loading} // Disable the button during loading state
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        {error && (
          <p className="mt-4 text-red-600 text-center font-semibold">{error}</p>
        )}
      </div>
    </div>
  );
}
