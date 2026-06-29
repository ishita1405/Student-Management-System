import React from "react";
import {
  FaHome,
  FaUserGraduate,
  FaPlusCircle,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const Sidebar = () => {

  const menu = [
    {
      title: "Dashboard",
      icon: <FaHome />,
      path: "/",
    },
    {
      title: "Students",
      icon: <FaUserGraduate />,
      path: "/students",
    },
    {
      title: "Add Student",
      icon: <FaPlusCircle />,
      path: "/add-student",
    },
    {
      title: "Settings",
      icon: <FaCog />,
      path: "/settings",
    },
  ];

  return (
    <aside className="bg-slate-900 text-white w-64 h-screen fixed">

      <div className="text-center py-6 border-b border-slate-700">

        <h1 className="text-2xl font-bold text-blue-400">
          Student MS
        </h1>

      </div>

      <div className="mt-8">

        {menu.map((item) => (

          <NavLink
            key={item.title}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-6 py-4 mx-3 rounded-lg mb-2 transition-all duration-300 ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-slate-700"
              }`
            }
          >

            {item.icon}

            {item.title}

          </NavLink>

        ))}

      </div>

      <div className="absolute bottom-8 w-full">

        <button className="flex items-center gap-3 px-6 py-4 hover:bg-red-600 w-full duration-300">

          <FaSignOutAlt />

          Logout

        </button>

      </div>

    </aside>
  );
};

export default Sidebar;