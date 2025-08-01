import React, { useContext } from "react";

import { Link } from "react-router";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";
import { AuthContext } from "./AuthContext";

const Bookings = () => {
  const { bookings, cancelBooking } = useContext(AuthContext);

  // Prepare chart data
  const chartData = bookings.map((lawyer) => ({
    name: lawyer.name,
    fee: parseInt(lawyer.fee),
  }));

  // Custom bar shape
  const CustomBar = (props) => {
    const { x, y, width, height, fill } = props;
    const radius = 10;
    return (
      <g>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx={radius}
          ry={radius}
          fill={fill}
        />
      </g>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-center mb-6">My Booked Appointments</h2>

      {bookings.length === 0 ? (
        <div className="text-center mt-10">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">No appointments booked yet.</h3>
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
          >
            Book an Appoinment
          </Link>
        </div>
      ) : (
        <>
          {/* Chart Section */}
          <div className="bg-white p-6 rounded-xl shadow mb-8">
            <h3 className="text-lg font-semibold mb-4 text-center">Lawyer Fees (Taka)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="fee" shape={<CustomBar />}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill="#4ade80" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Booked Lawyers List */}
          <div className="space-y-6">
            {bookings.map((lawyer) => (
              <div
                key={lawyer.id}
                className="bg-white shadow-lg rounded-xl p-5 border border-gray-100"
              >
                <div className="mb-3">
                  <h4 className="text-xl font-bold text-gray-800">{lawyer.name}</h4>
                  <p className="text-sm text-gray-600 mb-1">
                    <strong>Speciality:</strong> {lawyer.speciality}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Fee:</strong> {lawyer.fee} Taka
                  </p>
                </div>
                <button
                  onClick={() => cancelBooking(lawyer.id)}
                  className="w-full bg-red-100 text-red-700 py-2 rounded-md font-medium hover:bg-red-200 transition"
                >
                  Cancel Appointment
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Bookings;
