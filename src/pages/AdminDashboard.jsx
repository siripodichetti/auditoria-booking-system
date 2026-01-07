import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      
      try {
        const querySnapshot = await getDocs(collection(db, "bookingRequests"));
        const bookingsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setBookings(bookingsData);
        console.log("Fetched bookings:", bookingsData); // Debugging
      } catch (error) {
        console.error("Error fetching bookings:", error);
        setError("Error fetching bookings. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const bookingRef = doc(db, "bookingRequests", id);
      await updateDoc(bookingRef, { status: newStatus });

      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking.id === id ? { ...booking, status: newStatus } : booking
        )
      );
    } catch (error) {
      console.error("Error updating status:", error);
      setError("Error updating booking status. Please try again.");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {loading ? (
        <p>Loading bookings...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : bookings.length === 0 ? (
        <p>No booking requests found.</p>
      ) : (
        <table
          className="min-w-full border-collapse"
          border="1"
          cellPadding="10"
          style={{
            backgroundColor: "#f0f4ff",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <thead style={{ backgroundColor: "#dbeafe" }}>
            <tr>
              <th className="px-4 py-2 text-left">Club Email</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Time</th>
              <th className="px-4 py-2 text-left">Event Name</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Submitted At</th>
              <th className="px-4 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td className="px-4 py-2">{booking.clubName || "—"}</td>
                <td className="px-4 py-2">{booking.date || "—"}</td>
                <td className="px-4 py-2">{booking.time || "—"}</td>
                <td className="px-4 py-2">{booking.reason || "—"}</td>
                <td className="px-4 py-2">
                  <span
                    className={`font-semibold ${
                      booking.status === "Accepted"
                        ? "text-green-600"
                        : booking.status === "Rejected"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {booking.status}
                  </span>
                </td>
                <td className="px-4 py-2">
                  {booking.timestamp
                    ? new Date(booking.timestamp.seconds * 1000).toLocaleString()
                    : "—"}
                </td>
                <td className="px-4 py-2">
                  {booking.status === "Pending" ? (
                    <>
                      <button
                        onClick={() => handleStatusChange(booking.id, "Accepted")}
                        className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleStatusChange(booking.id, "Rejected")}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span className="italic text-gray-500">{booking.status}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDashboard;
