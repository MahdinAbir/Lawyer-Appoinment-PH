import React, { use, useContext } from "react";
import { useNavigate, useParams } from "react-router";
import { AuthContext } from "./AuthContext";

const lawyerPromise = fetch("/lawyers.JSON").then((res) => res.json());

const LawyerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addBooking } = useContext(AuthContext);

  const lawyers = use(lawyerPromise);
  const lawyer = lawyers.find((l) => l.licenseNumber == id);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const isAvailableToday = lawyer?.availability.includes(today);

  const handleBooking = () => {
    const success = addBooking(lawyer);
    if (success) {
      navigate("/bookings");
    }
  };

  // Custom error page for invalid license number
  if (!lawyer) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-3xl font-bold text-red-600 mb-4">No Lawyer Found</h1>
        <p className="text-lg text-gray-700">
          No lawyer found with this license number.
          <br />
          <span className="font-semibold">{id}</span>
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-6 px-6 cursor-pointer py-2 bg-green-500 text-white rounded hover:bg-green-700"
        >
          View All Lawyers
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6">
      {/* Header */}
      <div className="bg-gray-100 rounded-xl p-6 text-center mb-8">
        <h1 className="text-2xl font-bold mb-2">Lawyer’s Profile Details</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Get to know more about our legal experts and their professional background. 
          Here you’ll find essential details about the lawyer’s qualifications, experience, 
          availability, and consultation fees — everything you need to make an informed decision before booking an appointment.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white shadow-xl rounded-xl p-6 flex flex-col md:flex-row gap-8 mb-8">
        <div className="w-full md:w-1/3">
          <img
            src={lawyer.image}
            alt={lawyer.name}
            className="w-full rounded-xl object-cover shadow-md h-60"
          />
        </div>
        <div className="w-full md:w-2/3 space-y-2">
          <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
            {lawyer.experience} Experience
          </span>
          <h2 className="text-2xl font-bold">{lawyer.name}</h2>
          <p className="text-gray-700">{lawyer.speciality}</p>
          <p className="text-gray-600 text-sm">License No: {lawyer.licenseNumber}</p>

          <div className="mt-2">
            <p className="font-medium text-gray-800">Availability</p>
            <div className="flex flex-wrap gap-2 mt-1">
              {lawyer.availability.map((day, index) => (
                <span
                  key={index}
                  className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm"
                >
                  {day}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-2 font-semibold">
            Consultation Fee: <span className="text-green-600">Taka: {lawyer.fee}</span>
          </p>
        </div>
      </div>

      {/* Appointment Section */}
      <div className="bg-white shadow-md rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-semibold border-b pb-2">Book an Appointment</h3>

        <div className="flex justify-between items-center">
          <p className="text-gray-700 font-medium">Availability</p>
          {isAvailableToday ? (
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
              Lawyer Available Today
            </span>
          ) : (
            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
              Lawyer is Unavailable Today
            </span>
          )}
        </div>

        <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-md text-sm">
          ⚠️ Due to high client volume, we are currently accepting appointments for today only. 
          We appreciate your understanding and cooperation.
        </div>

        <div className="text-center">
          <button
            onClick={handleBooking}
            disabled={!isAvailableToday}
            className={`px-6 py-3 rounded-full font-semibold transition ${
              isAvailableToday
                ? "bg-green-600 text-white hover:bg-green-700"
                : "bg-gray-300 text-gray-600 cursor-not-allowed"
            }`}
          >
            Book Appointment Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default LawyerDetails;
