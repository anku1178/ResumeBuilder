"use client"

import { useState } from "react"
import { auth } from "./firebase";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ user, setUser, setShowLogin, currentView, onStartBuilding }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    auth.signOut().then(() => {
      setUser && setUser(null);
      navigate("/login");
    });
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">R</span>
            </div>
            <Link to="/" className="text-xl font-bold text-gray-900">ResumeBuilder</Link>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-3">
            {user ? (
              <div className="flex items-center space-x-3">
                <Link
                  to="/profile"
                  className="flex items-center space-x-2 px-3 py-1.5 text-gray-700 hover:text-gray-900 transition-colors rounded-lg hover:bg-gray-50 text-sm"
                >
                  <img
                    src={user.photoURL || "/placeholder.svg"}
                    alt={user.displayName || user.email}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium text-gray-700">{user.displayName || user.email}</span>
                </Link>
                <button onClick={handleLogout} className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center space-x-2 px-3 py-1.5 text-gray-700 hover:text-gray-900 transition-colors rounded-lg hover:bg-gray-50 text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </nav>

    </>
  )
}

export default Navbar
