import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

const ClubSignup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");  // State for error handling
  const [loading, setLoading] = useState(false);  // Loading state
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);  // Set loading to true when starting signup process
    setError("");  // Reset previous errors

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      setLoading(false);  // Reset loading state if password is too short
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/club-dashboard");
    } catch (error) {
      setError(error.message);  // Set error if signup fails
    } finally {
      setLoading(false);  // Reset loading state after signup attempt
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSignup}
        className="white-layout-box p-6 w-full max-w-sm mx-auto"
      >
        <h2 className="text-2xl font-bold mb-4 text-center text-primary-color">
          CLUB SIGNUP
        </h2>
        <input
          type="email"
          placeholder="Club Email"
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
          {loading ? "Signing Up..." : "Sign Up"}
        </button>
        {error && <p className="text-red-500 mt-4 text-center">{error}</p>} {/* Display error */}
      </form>
    </div>
  );
};

export default ClubSignup;
