import React, { useState } from "react";
import { HiOutlineMenu } from "react-icons/hi";

import { FaUserCircle } from "react-icons/fa";
import { useAuth } from "../contexts/AuthContext";
import LoginModal from "../components/LoginModal";
import ProfileModal from "../components/ProfileModal"; // import ProfileModal

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false); // new state
  const { user, logout } = useAuth();

  return (
    <nav className="flex items-center justify-between px-6 md:px-[100px] h-[90px] border-b border-gray-800 relative">
      {/* Logo */}
      <div className="logo">
        <h3 className="text-[25px] font-[700] text-orange-400">
          Easy<span className="text-white">Work</span>
        </h3>
      </div>

      {/* Desktop Icons */}
      <div className="hidden md:flex items-center gap-4">
        

        {/* User Profile */}
        <div className="relative">
          {user ? (
            <img
              src={user.photoURL || "/default-avatar.png"}
              alt={user.displayName || "User"}
              className="w-8 h-8 rounded-full cursor-pointer"
              onClick={() => setProfileDropdown(!profileDropdown)}
            />
          ) : (
            <FaUserCircle
              className="text-white text-2xl cursor-pointer"
              onClick={() => setLoginOpen(true)}
            />
          )}

          {/* Profile Dropdown */}
          {profileDropdown && user && (
            <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-md flex flex-col p-2 gap-2 z-50">
              <p className="text-white px-3 py-1 border-b border-gray-700">
                {user.displayName || user.email}
              </p>
              <button
                className="text-left px-3 py-1 hover:bg-gray-700 rounded"
                onClick={() => {
                  setProfileModalOpen(true);
                  setProfileDropdown(false);
                }}
              >
                Profile
              </button>
              <button
                className="text-left px-3 py-1 hover:bg-gray-700 rounded"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white text-2xl focus:outline-none"
        >
          <HiOutlineMenu />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-[90px] right-0 w-40 bg-gray-900 border border-gray-800 rounded-md flex flex-col p-2 gap-2 md:hidden z-50">
         
          {user ? (
            <>
              <button
                onClick={() => {
                  setProfileModalOpen(true);
                  setMenuOpen(false);
                }}
                className="text-white text-left px-3 py-1 hover:bg-gray-700 rounded"
              >
                Profile
              </button>
              <button
                onClick={logout}
                className="text-white text-left px-3 py-1 hover:bg-gray-700 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                setLoginOpen(true);
                setMenuOpen(false);
              }}
              className="text-white text-left px-3 py-1 hover:bg-gray-700 rounded"
            >
              Login / Signup
            </button>
          )}
        </div>
      )}

      {/* Login Modal */}
      {loginOpen && <LoginModal closeModal={() => setLoginOpen(false)} />}

      {/* Profile Modal */}
      {profileModalOpen && (
        <ProfileModal closeModal={() => setProfileModalOpen(false)} />
      )}
    </nav>
  );
};

export default Navbar;
