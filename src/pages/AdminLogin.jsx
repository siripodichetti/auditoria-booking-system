import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase"; // Make sure firebase.js is set up correctly
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // To display error messages
  const [loading, setLoading] = useState(false);  // Optional loading state
  const navigate = useNavigate();

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoading(true);  // Set loading to true when starting login process
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/admin-dashboard");  // Redirect after successful login
    } catch (error) {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);  // Reset loading state after login attempt
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleAdminLogin} className="white-layout-box p-6 w-full max-w-sm mx-auto">
        <h2 className="text-2xl font-bold mb-4 text-center text-primary-color">ADMIN LOGIN</h2>
        
        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded"
          required
        />
        
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded"
          required
        />
        
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded"
          disabled={loading}  // Disable button during loading state
        >
          {loading ? "Logging in..." : "Login as Admin"}
        </button>
        
        {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
      </form>
    </div>
  );
}
