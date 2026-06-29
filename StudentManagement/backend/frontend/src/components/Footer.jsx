import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white shadow-inner mt-auto">

      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center">

        <p className="text-gray-600">
          © {new Date().getFullYear()} Student Management System
        </p>

        <p className="text-blue-600 font-semibold mt-2 md:mt-0">
          Designed by Ishita Nimje
        </p>

      </div>

    </footer>
  );
};

export default Footer;