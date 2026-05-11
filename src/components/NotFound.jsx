import React from "react";
import { FaFrownOpen } from "react-icons/fa";

const NotFound = () => {
  return (
    <div>
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mt-32">
        Your Search Didn't Yield Any Results{" "}
        <FaFrownOpen className="inline-block ml-2" />
      </h1>
    </div>
  );
};

export default NotFound;
