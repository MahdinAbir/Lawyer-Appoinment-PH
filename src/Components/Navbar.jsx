// components/Navbar.jsx
import React from "react";
import { NavLink } from "react-router";
import NavLinks from "./Navlinks";


const Navbar = () => {
  return (
    <div className="bg-white shadow-md sticky top-0 z-50">
      <div className="flex justify-between items-center px-8 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2 text-2xl font-bold text-gray-800">
          <img className="max-h-10" src="https://i.postimg.cc/NjKdfvpN/logo.png" alt="" />
          <h1>Law.BD</h1>
          
        </div>

        {/* Nav Links */}
        <div className="hidden md:block">
          <NavLinks />
        </div>

        {/* Contact Now Button */}
        <div>
          <NavLink to="/contact">
            <button className="btn px-5 py-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition">
              Contact Now
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
