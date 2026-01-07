import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function ClubDashboard() {
  const [formData, setFormData] = useState({
    clubName: "",
    date: "",
    time: "",
    reason: "",
  });
  const [message, setMessage] = useState("");
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  const userEmail = auth.currentUser?.email;

  useEffect(() => {
    if (!userEmail) {
      navigate("/club-login");
    } else {
      setFormData((prev) => ({ ...prev, clubName: userEmail }));
      fetchBookings();
    }
  }, [userEmail, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "bookingRequests"), {
        ...formData,
        status: "Pending",
        user: userEmail,
        timestamp: new Date()
      });
      setMessage("✅ Booking request submitted!");
      setFormData({ clubName: userEmail, date: "", time: "", reason: "" });
      fetchBookings();
    } catch (err) {
      console.error("Error adding booking: ", err);
      setMessage("❌ Something went wrong.");
    }
  };

  const fetchBookings = async () => {
    try {
      const q = query(collection(db, "bookingRequests"), where("user", "==", userEmail));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setBookings(data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">🎭 Club Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1.5 rounded hover:bg-red-600 transition ml-auto mt-4"
        >
          Logout
        </button>
      </div>

      <div className="white-layout-box">
        <h2 className="text-xl font-semibold mb-4">📅 Book the Auditorium</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="clubName"
            value={formData.clubName}
            readOnly
            className="w-full p-2 border rounded bg-gray-100"
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="text"
            name="time"
            placeholder="Time Slot (e.g. 6:00 PM - 9:00 PM)"
            value={formData.time}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <textarea 
            name="reason"
            placeholder="Reason for booking"
            value={formData.reason}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Submit Request
          </button>
        </form>
        {message && <p className="mt-4 text-center text-green-600">{message}</p>}
      </div>

      <div className="mt-10 max-w-3xl mx-auto">
        <h3 className="text-lg font-semibold mb-2">📋 Your Booking Requests</h3>
        <ul className="space-y-4">
          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <li key={booking.id} className="bg-white p-4 rounded shadow">
                <p><strong>Date:</strong> {booking.date}</p>
                <p><strong>Time:</strong> {booking.time}</p>
                <p><strong>Reason:</strong> {booking.reason}</p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className={
                      booking.status === "Accepted"
                        ? "text-green-600 font-semibold"
                        : booking.status === "Rejected"
                        ? "text-red-600 font-semibold"
                        : "text-yellow-600 font-semibold"
                    }
                  >
                    {booking.status}
                  </span>
                </p>
              </li>
            ))
          ) : (
            <p>No booking requests found.</p>
          )}
        </ul>
      </div>
    </div>
  );
}
