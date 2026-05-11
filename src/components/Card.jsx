import React from "react";
import { Link } from "react-router-dom";

const Card = ({ name, population, region, capital, flags, darkMode }) => {
  return (
    <div
      className={`w-80 h-auto mx-auto  rounded mt-8 shadow-md ${darkMode ? "bg-gray-800 text-white" : "bg-white "}`}
    >
      <Link to={`/details/${name}`}>
        <div className="h-50 cursor-pointer">
          <img
            className="w-full h-full object-cover"
            src={flags}
            alt={`${name} flag`}
          />
        </div>
      </Link>

      <div className="py-4 px-3">
        <h2 className="text-lg font-semibold mb-4">{name}</h2>
        <p className="font-semibold">
          Population:{" "}
          <span className="font-normal text-gray-400">{population}</span>
        </p>
        <p className="font-semibold">
          Region: <span className="font-normal text-gray-400">{region}</span>
        </p>
        <p className="font-semibold">
          Capital: <span className="font-normal text-gray-400">{capital}</span>
        </p>
      </div>
    </div>
  );
};

export default Card;
