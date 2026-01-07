// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return <div className="text-white text-center mt-20">Loading...</div>;
  }

  if (!user) {
    // Not logged in
    return <Navigate to="/club-login" />;
  }

  const isAdmin = user.email === "admin@college.com"; // ✅ exact match

  if (adminOnly && !isAdmin) {
    // Only admin allowed
    return <Navigate to="/unauthorized" />;
  }

  if (!adminOnly && isAdmin) {
    // Admin should not see club pages
    return <Navigate to="/unauthorized" />;
  }

  return children; // ✅ Authorized, show the page
}
