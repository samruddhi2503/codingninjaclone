import React from "react";

const Dropdown = ({ options }) => {
  return (
    <div className="absolute top-10 left-0 w-56 bg-white shadow-lg rounded-lg border py-2 z-50">
      {options.map((option, idx) => (
        <a
          key={idx}
          href="#"
          className="block px-4 py-2 text-gray-700 hover:bg-orange-100 hover:text-orange-600 transition duration-200"
        >
          {option}
        </a>
      ))}
    </div>
  );
};

export default Dropdown;
