import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ClubSignup from "./pages/ClubSignup";
import ClubLogin from "./pages/ClubLogin";
import AdminLogin from "./pages/AdminLogin";
import ClubDashboard from "./pages/ClubDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Unauthorized from "./pages/Unauthorized";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/club-signup" element={<ClubSignup />} />
      <Route path="/club-login" element={<ClubLogin />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route
        path="/club-dashboard"
        element={
          <ProtectedRoute>
            <ClubDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute adminOnly={true}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/unauthorized" element={<Unauthorized />} />
    </Routes>
  );
}

export default App;
