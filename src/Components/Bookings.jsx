import React, { useContext } from "react";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { AuthContext } from "./AuthContext";

const Bookings = () => {
  const { bookings, cancelBooking } = useContext(AuthContext);

  const data = bookings.map((lawyer) => ({
    name: lawyer.name,
    fee: parseInt(lawyer.fee),
  }));

  if (bookings.length === 0) {
    return (
      <div className="text-center mt-10 text-xl text-gray-600">No appointments booked yet.</div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Chart Section */}
      <div className="bg-white p-4 rounded-xl shadow mb-8">
        <h2 className="text-xl font-bold text-center mb-4">Appointment Fee Chart</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="fee" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Bookings List */}
      <h3 className="text-2xl font-bold text-center mb-4">My Today Appointments</h3>
      {bookings.map((lawyer) => (
        <div
          key={lawyer.id}
          className="bg-white shadow p-4 mb-4 rounded-lg border"
        >
          <div className="flex justify-between items-center mb-2">
            <div>
              <h4 className="text-lg font-semibold">{lawyer.name}</h4>
              <p className="text-sm text-gray-600">{lawyer.speciality}</p>
            </div>
            <div className="text-sm font-semibold">Appointment Fee: {lawyer.fee} Taka</div>
          </div>
          <button
            onClick={() => cancelBooking(lawyer.id)}
            className="w-full border border-red-500 text-red-500 py-2 rounded hover:bg-red-50 transition"
          >
            Cancel Appointment
          </button>
        </div>
      ))}
    </div>
  );
};

export default Bookings;
