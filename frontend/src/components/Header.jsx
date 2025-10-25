// src/components/Header.jsx
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

const Header = () => {
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserContext);

  const handleLogout = async () => {
    try {
      await fetch("/api/users/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      setUser(null);

      navigate("/register");
    } catch (error) {
      console.error("Failed to logout:", error);
    }
  };

  const handleLogo = () => {
    navigate("/");
  };

  return (
    <header className="fixed bg-richblack-800 text-white py-4 px-6 shadow-md w-full">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold cursor-pointer" onClick={handleLogo}>
          Voice4Edu
        </div>
        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-blue-100">
            Home
          </Link>
          {user ? (
            <a onClick={handleLogout} className="cursor-pointer">
              Logout
            </a>
          ) : (
            <Link to="/register" className="hover:text-blue-100">
              Register
            </Link>
          )}
        </nav>
        <button className="md:hidden text-2xl">
          <i className="fas fa-bars"></i>
        </button>
      </div>
    </header>
  );
};

export default Header;
