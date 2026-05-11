import React from "react";
import { useParams } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import data from "/data.json";

const CardDetails = ({ darkMode }) => {
  const params = useParams();
  const country = data.find((item) => item.name === params.name);
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="
    pt-20 px-8 "
    >
      <button
        className={` px-6 py-2 mt-8 flex items-center gap-2 cursor-pointer bg-gray-800 shadow-sm ${darkMode ? "text-white" : "text-gray-900 bg-white"}`}
        onClick={() => navigate(-1)}
      >
        <IoMdArrowBack /> Back
      </button>

      <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-12 max-w-5xl mx-auto space-x-8">
        <img
          src={country.flags.svg}
          alt={country.name}
          className="w-80 md:w-120 rounded-md shadow"
        />

        <div className=" md:text-left">
          <h1 className="py-2 text-2xl font-bold">{country.name}</h1>

          <p>
            Native Name :
            <span className="text-gray-400"> {country.nativeName}</span>
          </p>

          <p>
            Population :
            <span className="text-gray-400"> {country.population}</span>
          </p>

          <p>
            Region :<span className="text-gray-400"> {country.region}</span>
          </p>

          <p>
            Sub-Region :
            <span className="text-gray-400"> {country.subregion}</span>
          </p>

          <p>
            Capital :<span className="text-gray-400"> {country.capital}</span>
          </p>

          <br />

          <p>
            Top Level Domain :
            <span className="text-gray-400"> {country.topLevelDomain}</span>
          </p>

          <p>
            Currencies :
            <span className="text-gray-400"> {country.currencies[0].name}</span>
          </p>

          <p>
            Languages :
            <span className="text-gray-400"> {country.languages[0].name}</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default CardDetails;
