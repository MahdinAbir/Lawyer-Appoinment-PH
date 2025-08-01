// components/NavLinks.jsx
import React from "react";
import { NavLink } from "react-router";

const NavLinks = ({ direction = "horizontal", className = "" }) => {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-green-600 font-semibold border-b-2 border-green-600 pb-1"
      : "hover:text-green-600 transition-all duration-300";

  const baseClass = direction === "horizontal" ? "flex gap-8" : "flex flex-col gap-4";

  return (
    <ul className={`${baseClass} ${className}`}>
      <li>
        <NavLink to="/" className={navLinkClass}>Home</NavLink>
      </li>
      <li>
        <NavLink to="/bookings" className={navLinkClass}>My Bookings</NavLink>
      </li>
      <li>
        <NavLink to="/blogs" className={navLinkClass}>Blogs</NavLink>
      </li>
      <li>
        <NavLink to="/contact" className={navLinkClass}>Contact Us</NavLink>
      </li>
    </ul>
  );
};

export default NavLinks;
