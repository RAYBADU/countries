import React from "react";
import Nav from "./components/Nav";
import Home from "./components/Home";
import { useState } from "react";
import CardDetails from "./components/CardDetails";
import { Routes, Route } from "react-router-dom";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <div
      className={`${darkMode ? "bg-gray-900 h-screen text-white" : "bg-gray-100 h-screen text-gray-900"}`}
    >
      <div className="fixed w-full z-10">
        <Nav darkMode={darkMode} setDarkMode={setDarkMode} />
      </div>

      <Routes>
        <Route path="/" element={<Home darkMode={darkMode} />} />
        <Route
          path="/details/:name"
          element={<CardDetails darkMode={darkMode} />}
        />
      </Routes>
    </div>
  );
};

export default App;
