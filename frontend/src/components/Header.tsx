import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { useMutation, useQueryClient } from "react-query";
import * as apiClient from "../api/auth";
import {
  FaBars,
  FaTimes,
  FaHotel,
  FaUser,
  FaSignOutAlt,
  FaBookmark,
  FaPlus,
  FaList,
  FaTachometerAlt,
} from "react-icons/fa";

const Header = () => {
  const { isLoggedIn, userFirstName, userRole, showToast } = useAppContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: signOut } = useMutation(apiClient.signOut, {
    onSuccess: () => {
      queryClient.invalidateQueries("validateToken");
      showToast({ message: "Signed out successfully", type: "SUCCESS" });
      navigate("/");
    },
    onError: () => showToast({ message: "Error signing out", type: "ERROR" }),
  });

  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-700 shadow-lg sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-blue-500 p-1.5 rounded-lg group-hover:bg-blue-400 transition-colors">
              <FaHotel className="text-white text-lg" />
            </div>
            <span className="text-white text-xl font-bold tracking-tight">Bookern</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-blue-200 hover:text-white transition-colors font-medium text-sm">
              Home
            </Link>
            <Link to="/search" className="text-blue-200 hover:text-white transition-colors font-medium text-sm">
              Hotels
            </Link>
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  <FaUser className="text-xs" />
                  <span>Hi, {userFirstName || "User"}</span>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                    {userRole === "admin" && (
                      <Link
                        to="/admin"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        <FaTachometerAlt className="text-blue-500" />
                        Admin Dashboard
                      </Link>
                    )}
                    <Link
                      to="/my-bookings"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      <FaBookmark className="text-blue-500" />
                      My Bookings
                    </Link>
                    <Link
                      to="/my-hotels"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      <FaList className="text-blue-500" />
                      My Hotels
                    </Link>
                    <Link
                      to="/add-hotel"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      <FaPlus className="text-blue-500" />
                      Add Hotel
                    </Link>
                    <div className="border-t border-gray-100">
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          signOut();
                        }}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <FaSignOutAlt />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/sign-in"
                  className="text-blue-200 hover:text-white text-sm font-medium transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-500 hover:bg-blue-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-blue-700">
            <div className="flex flex-col gap-2">
              <Link to="/" onClick={() => setMenuOpen(false)} className="text-blue-200 hover:text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors">Home</Link>
              <Link to="/search" onClick={() => setMenuOpen(false)} className="text-blue-200 hover:text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors">Hotels</Link>
              {isLoggedIn ? (
                <>
                  {userRole === "admin" && (
                    <Link to="/admin" onClick={() => setMenuOpen(false)} className="text-blue-200 hover:text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors">Admin Dashboard</Link>
                  )}
                  <Link to="/my-bookings" onClick={() => setMenuOpen(false)} className="text-blue-200 hover:text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors">My Bookings</Link>
                  <Link to="/my-hotels" onClick={() => setMenuOpen(false)} className="text-blue-200 hover:text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors">My Hotels</Link>
                  <Link to="/add-hotel" onClick={() => setMenuOpen(false)} className="text-blue-200 hover:text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors">Add Hotel</Link>
                  <button onClick={() => { setMenuOpen(false); signOut(); }} className="text-red-300 hover:text-white px-3 py-2 rounded-lg hover:bg-red-700 transition-colors text-left">Sign Out</button>
                </>
              ) : (
                <>
                  <Link to="/sign-in" onClick={() => setMenuOpen(false)} className="text-blue-200 hover:text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors">Sign In</Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="bg-blue-500 text-white px-3 py-2 rounded-lg text-center">Register</Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Click outside to close dropdown */}
      {dropdownOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
      )}
    </header>
  );
};

export default Header;
