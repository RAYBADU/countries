import React from "react";
import { CiSearch } from "react-icons/ci";
import Card from "./Card";
import data from "/data.json";
import { useState } from "react";
import NotFound from "./NotFound";
import { motion } from "framer-motion";

const Home = ({ darkMode }) => {
  const [input, setInput] = useState("");

  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(input.toLowerCase()),
  );

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className={`pt-20 px-4 md:px-12 lg:px-16 xl:px-20 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}
    >
      <div
        className={`flex items-center justify-between flex-col md:flex-row  w-full px-6 py-4 rounded-md  `}
      >
        {/* search box */}
        <div className="mt-10 w-80 md:w-96 relative mx-auto md:mx-0">
          <input
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Search for a country..."
            className={
              "w-full h-14 border border-white/50 py-3 pl-12 pr-4 rounded-md shadow-sm  text-sm md:text-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent " +
              (darkMode ? "bg-gray-800" : "bg-white ")
            }
          />

          <CiSearch className="text-2xl absolute left-4 top-7 -translate-y-1/2  " />
        </div>

        {/* filter */}

        <select
          name="#"
          id="#"
          className={` border border-white/50 py-3 pl-4 pr-4 rounded-md shadow-sm mt-4 ${darkMode ? "bg-gray-900 text-white" : ""} `}
        >
          <option value="Filter By Region">Filter By Region</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      {filteredData.length === 0 ? <NotFound /> : null}

      {/* country cards */}
      <div className="gap-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-8">
        {filteredData.map((item) => (
          <Card
            name={item.name}
            population={item.population}
            region={item.region}
            capital={item.capital}
            flags={item.flags.png}
            darkMode={darkMode}
          />
        ))}
      </div>
    </motion.section>
  );
};

export default Home;
