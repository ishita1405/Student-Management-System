import {
  FaHome,
  FaUserGraduate,
  FaUserPlus,
  FaUser,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const Sidebar = ({ open }) => {

  const menus = [

    {
      title:"Dashboard",
      path:"/",
      icon:<FaHome/>
    },

    {
      title:"Students",
      path:"/students",
      icon:<FaUserGraduate/>
    },

    {
      title:"Add Student",
      path:"/add-student",
      icon:<FaUserPlus/>
    },

    {
      title:"Profile",
      path:"/profile",
      icon:<FaUser/>
    },

    {
      title:"Settings",
      path:"/settings",
      icon:<FaCog/>
    }

  ];

  return (

    <aside className={`
    bg-slate-950
    text-white
    w-72
    fixed
    h-screen
    transition-all
    duration-300
    ${open ? "left-0":"-left-72"}
    lg:left-0`}>

      <div className="h-20 flex items-center justify-center border-b border-slate-800">

        <div>

          <h1 className="text-3xl font-bold text-indigo-400">

            STUDENT

          </h1>

          <p className="text-xs text-gray-400 tracking-widest text-center">

            REGISTRY

          </p>

        </div>

      </div>

      <div className="mt-10 px-4">

        {menus.map((menu,index)=>(

          <NavLink

          key={index}

          to={menu.path}

          className={({isActive})=>`

          flex
          items-center
          gap-4
          mb-3
          px-5
          py-4
          rounded-2xl
          transition-all
          duration-300

          ${isActive

          ?"bg-gradient-to-r from-indigo-600 to-blue-600"

          :"hover:bg-slate-800"}

          `}

          >

            <div className="text-xl">

              {menu.icon}

            </div>

            <span className="font-medium">

              {menu.title}

            </span>

            <span className="ml-auto bg-slate-800 px-2 rounded text-xs">

              {String.fromCharCode(65+index)}

            </span>

          </NavLink>

        ))}

      </div>

      <div className="absolute bottom-8 w-full px-4">

        <button className="w-full flex items-center gap-3 justify-center bg-red-500 hover:bg-red-600 py-3 rounded-xl">

          <FaSignOutAlt/>

          Logout

        </button>

      </div>

    </aside>

  );

};

export default Sidebar;