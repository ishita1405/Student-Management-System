import {
  FaBars,
  FaBell,
  FaSearch,
  FaUserCircle,
  FaChevronDown,
} from "react-icons/fa";

const Navbar = ({ toggleSidebar }) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 border-b border-gray-200">

      <div className="h-16 flex items-center justify-between px-6">

        {/* Left */}

        <div className="flex items-center gap-4">

          <button
            onClick={toggleSidebar}
            className="lg:hidden text-2xl"
          >
            <FaBars />
          </button>

          <div>

            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">

              Student Registry

            </h1>

            <p className="text-xs text-gray-500">

              Academic Management Portal

            </p>

          </div>

        </div>

        {/* Center */}

        <div className="hidden md:flex items-center bg-gray-100 rounded-xl px-4 w-[380px]">

          <FaSearch className="text-gray-500"/>

          <input
            placeholder="Search students..."
            className="bg-transparent outline-none px-3 py-3 w-full"
          />

          <kbd className="text-xs bg-white rounded px-2 py-1 border">

            Ctrl K

          </kbd>

        </div>

        {/* Right */}

        <div className="flex items-center gap-6">

          <button className="relative">

            <FaBell className="text-xl text-gray-600"/>

            <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">

              4

            </span>

          </button>

          <div className="flex items-center gap-3 cursor-pointer">

            <img
              src="https://i.pravatar.cc/100"
              className="h-11 w-11 rounded-full border-2 border-indigo-500"
            />

            <div className="hidden md:block">

              <h2 className="font-semibold">

                Ishita Nimje

              </h2>

              <p className="text-xs text-gray-500">

                Administrator

              </p>

            </div>

            <FaChevronDown className="text-gray-500"/>

          </div>

        </div>

      </div>

    </header>
  );
};

export default Navbar;