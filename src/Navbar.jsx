import React from 'react'
import { FaShoppingCart, FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { NavLink } from 'react-router-dom';
// import { FaShoppingCart, FaSignOutAlt, FaUserCircle } from "react-icons/fa";

const Navbar = () => {
    const userName = localStorage.getItem("username") || "Guest";
  return (
    <div className='' > 
              <header className="flex justify-between items-center px-8 py-4 bg-gray-950 text-white">
        <h1 className="text-2xl font-bold text-green-400">SkyMart</h1>

<nav className="space-x-6 text-xl font-semibold">
  <NavLink
    to="/main"
    className={({ isActive }) =>
      `hover:text-green-300 ${isActive ? "underline underline-offset-4" : ""}`
    }
  >
    Home
  </NavLink>

  <NavLink
    to="/shop"
    className={({ isActive }) =>
      `hover:text-green-300 ${isActive ? "underline underline-offset-4" : ""}`
    }
  >
    Shop
  </NavLink>

  <NavLink
    to="/about"
    className={({ isActive }) =>
      `hover:text-green-300 ${isActive ? "underline underline-offset-4" : ""}`
    }
  >
    About
  </NavLink>
</nav>
        <div className="flex items-center space-x-4">
          <FaUserCircle className="text-green-400 text-2xl" />
          <span>{userName}</span>
          <FaShoppingCart className="text-green-400 text-2xl cursor-pointer" />
          <FaSignOutAlt
            className="text-red-400 text-2xl cursor-pointer"
            onClick={() => {
              localStorage.removeItem("username");
              localStorage.removeItem("userData");
              window.location.href = "/";
            }}
          />
        </div>
      </header>
      </div>
  )
}

export default Navbar