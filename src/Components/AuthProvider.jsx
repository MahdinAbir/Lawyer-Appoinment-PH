import React, { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';
import { toast } from 'react-toastify';

const AuthProvider = ({ children }) => {
  const [bookings, setBookings] = useState(() => {
    const stored = localStorage.getItem("bookings");
    return stored ? JSON.parse(stored) : [];
  });

  // Save to localStorage whenever bookings change
  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (lawyer) => {
    const alreadyBooked = bookings.some((b) => b.id === lawyer.id);

    if (alreadyBooked) {
      toast.warn(`You have already booked ${lawyer.name}`, {
        position: "top-center",
        autoClose: 3000,
      });
      return false;
    }

    setBookings((prev) => [...prev, lawyer]);
    toast.success(`Successfully booked ${lawyer.name}`, {
      position: "top-center",
      autoClose: 3000,
    });

    return true;
  };

  const cancelBooking = (id) => {
    const canceledLawyer = bookings.find((l) => l.id === id);
    setBookings((prev) => prev.filter((l) => l.id !== id));

    if (canceledLawyer) {
      toast.info(`Canceled appointment with ${canceledLawyer.name}`, {
        position: "top-center",
        autoClose: 3000,
      });
    }
  };

  return (
    <AuthContext.Provider value={{ bookings, addBooking, cancelBooking }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
