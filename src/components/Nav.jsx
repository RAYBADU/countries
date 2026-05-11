import React from "react";
import { IoMoonOutline } from "react-icons/io5";
import { IoMdSunny } from "react-icons/io";

const Nav = ({ darkMode, setDarkMode }) => {
  return (
    <nav
      className={`shadow-sm  p-6 flex items-center justify-between ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}
    >
      <h1 className=" text-xl md:text-2xl font-semibold">
        Where in the world?
      </h1>
      <button
        className=" cursor-pointer px-2 py-2 flex items-center gap-2 text-sm md:text-md"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? (
          <IoMdSunny className="text-xl" />
        ) : (
          <IoMoonOutline className="text-xl" />
        )}
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </nav>
  );
};

export default Nav;
