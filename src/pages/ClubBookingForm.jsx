import React, { useState } from "react";
import { db } from "../firebase"; // Ensure Firebase is configured correctly
import { collection, addDoc } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext"; // Ensure AuthContext is set up correctly

const ClubBookingForm = () => {
  const { currentUser } = useAuth();
  console.log("Current user:", currentUser); // Debugging: check if user is logged in

  const [formData, setFormData] = useState({
    eventName: "",
    date: "",
    time: "",
  });
  const [error, setError] = useState(""); // For error handling
  const [success, setSuccess] = useState(""); // Optional: success message

  // Show a message if the user is not logged in
  if (!currentUser) {
    return (
      <div className="p-4 text-red-600 text-center font-semibold">
        ❌ Please log in to make a booking request.
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous error
    setSuccess(""); // Clear previous success message

    if (!formData.eventName || !formData.date || !formData.time) {
      setError("⚠️ All fields are required.");
      return;
    }

    try {
      console.log("Submitting booking data:", formData);

      await addDoc(collection(db, "bookingRequests"), {
        ...formData,
        clubEmail: currentUser.email,
        status: "pending",
        timestamp: new Date(),
      });

      setFormData({ eventName: "", date: "", time: "" });
      setSuccess("✅ Booking request submitted successfully!");
    } catch (err) {
      console.error("Firestore error:", err.message);
      setError("❌ Failed to send booking request. Please try again.");
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white rounded shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">📅 Book the Auditorium</h2>

      {/* Show success or error messages */}
      {success && <p className="text-green-600 text-center mb-2">{success}</p>}
      {error && <p className="text-red-600 text-center mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="eventName"
          title="Enter the event name"
          placeholder="Event Name"
          value={formData.eventName}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="date"
          name="date"
          title="Choose the date of the event"
          value={formData.date}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="time"
          name="time"
          title="Choose the time of the event"
          value={formData.time}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          Submit Request
        </button>
      </form>
    </div>
  );
};

export default ClubBookingForm;
