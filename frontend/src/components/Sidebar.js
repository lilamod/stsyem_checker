import React from "react";
import { Link } from "react-router-dom";
import { FaTachometerAlt, FaSignInAlt, FaUserPlus } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">SysAdmin</h2>
      <nav className="sidebar-nav">
        <Link to="/dashboard" className="sidebar-link">
          <FaTachometerAlt className="icon" /> Dashboard
        </Link>
        <Link to="/login" className="sidebar-link">
          <FaSignInAlt className="icon" /> Login
        </Link>
        <Link to="/signup" className="sidebar-link">
          <FaUserPlus className="icon" /> Signup
        </Link>
      </nav>
    </div>
  );
}
