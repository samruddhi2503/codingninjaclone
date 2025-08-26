import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-black text-white px-8 py-4 shadow-md font-sans">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold cursor-pointer hover:text-orange-400 transition duration-300">
          CodingNinjas
        </div>

        {/* Menu Items */}
        <ul className="hidden md:flex space-x-8 text-sm font-medium">
          {/* Job Bootcamp */}
          <li className="relative group cursor-pointer">
            <span className="hover:text-orange-400 transition duration-300">
              Job Bootcamp
            </span>
            <ul className="absolute left-0 mt-2 hidden group-hover:block bg-gray-900 shadow-lg rounded-lg w-40 text-sm">
              <li className="px-4 py-2 hover:bg-gray-700">Full Stack</li>
              <li className="px-4 py-2 hover:bg-gray-700">Data Science</li>
              <li className="px-4 py-2 hover:bg-gray-700">DSA</li>
            </ul>
          </li>

          {/* IIT Certifications */}
          <li className="relative group cursor-pointer">
            <span className="hover:text-orange-400 transition duration-300">
              IIT Certifications
            </span>
            <ul className="absolute left-0 mt-2 hidden group-hover:block bg-gray-900 shadow-lg rounded-lg w-48 text-sm">
              <li className="px-4 py-2 hover:bg-gray-700">AI/ML</li>
              <li className="px-4 py-2 hover:bg-gray-700">Cloud Computing</li>
              <li className="px-4 py-2 hover:bg-gray-700">Cyber Security</li>
            </ul>
          </li>

          {/* New Launches */}
          <li className="relative group cursor-pointer">
            <span className="hover:text-orange-400 transition duration-300">
              New Launches
            </span>
            <ul className="absolute left-0 mt-2 hidden group-hover:block bg-gray-900 shadow-lg rounded-lg w-40 text-sm">
              <li className="px-4 py-2 hover:bg-gray-700">Blockchain</li>
              <li className="px-4 py-2 hover:bg-gray-700">AR/VR</li>
            </ul>
          </li>
        </ul>

        {/* Buttons */}
        <div className="hidden md:flex space-x-4">
          <button className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 transition duration-300">
            Login
          </button>
          <button className="px-4 py-2 rounded-lg border border-orange-500 hover:bg-orange-500 transition duration-300">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
