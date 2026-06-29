import React from "react";
import {
  FaBell,
  FaSearch,
  FaUserCircle,
} from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md h-16 px-6 flex justify-between items-center sticky top-0 z-50">

      {/* Search */}
      <div className="relative w-80 hidden md:block">
        <input
          type="text"
          placeholder="Search students..."
          className="w-full border rounded-full py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <FaSearch className="absolute left-3 top-3 text-gray-400" />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6">

        <button className="relative">
          <FaBell
            size={22}
            className="text-gray-600 hover:text-blue-600 duration-300"
          />

          <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs h-5 w-5 flex justify-center items-center">
            3
          </span>
        </button>

        <div className="flex items-center gap-3">

          <FaUserCircle
            size={40}
            className="text-blue-600"
          />

          <div className="hidden md:block">

            <h3 className="font-semibold">
              Ishita Nimje
            </h3>

            <p className="text-sm text-gray-500">
              Administrator
            </p>

          </div>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;