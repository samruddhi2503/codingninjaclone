import React, { useState } from "react";

const HeroSection = () => {
  return (
    <div className="bg-black text-white px-10 py-16 flex flex-col md:flex-row justify-between items-center gap-10">
      {/* Left Side - Texts */}
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-3xl font-bold leading-snug hover:text-orange-500 transition duration-300">
          Restricted by opportunities? <br />
          Get the tech career you deserve. Faster.
        </h2>

        <div className="space-y-4">
          <p className="flex items-center gap-2 hover:text-orange-400 transition duration-300">
            ✅ 128% average hike via our placement cell
          </p>
          <p className="flex items-center gap-2 hover:text-orange-400 transition duration-300">
            ✅ 1.5 Lac+ learners cracked top tech companies
          </p>
          <p className="flex items-center gap-2 hover:text-orange-400 transition duration-300">
            ✅ 1,400+ alumni in MAANG & 103 unicorn startups
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="md:w-1/2 bg-white text-black rounded-xl shadow-lg p-8">
        <h3 className="text-xl font-semibold mb-6 text-center">
          Let’s find the right course for you
        </h3>

        <form className="space-y-4">
          {/* Experience Dropdown */}
          <select className="w-full border rounded-md px-4 py-2 hover:border-orange-400 focus:outline-none">
            <option>Working Professional - Technical Roles</option>
            <option>Working Professional - Non Technical</option>
            <option>College Student - Final Year</option>
            <option>College Student - 1st to Pre-final Year</option>
            <option>Others</option>
          </select>

          {/* Topic Dropdown */}
          <select className="w-full border rounded-md px-4 py-2 hover:border-orange-400 focus:outline-none">
            <option>Select topic of interest</option>
            <option>Web Development</option>
            <option>Data Science</option>
            <option>DSA & Competitive Programming</option>
            <option>Machine Learning</option>
          </select>

          {/* Name */}
          <input
            type="text"
            placeholder="Enter name"
            className="w-full border rounded-md px-4 py-2 hover:border-orange-400 focus:outline-none"
          />

          {/* Phone */}
          <input
            type="tel"
            placeholder="Enter phone number"
            className="w-full border rounded-md px-4 py-2 hover:border-orange-400 focus:outline-none"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Enter email"
            className="w-full border rounded-md px-4 py-2 hover:border-orange-400 focus:outline-none"
          />

          {/* Checkbox */}
          <div className="flex items-start gap-2 text-sm">
            <input type="checkbox" className="mt-1" />
            <p>
              I authorise Coding Ninjas to contact me with course updates & offers via 
              Email/SMS/Whatsapp/Call. I have read and agree to{" "}
              <span className="text-orange-500 cursor-pointer hover:underline">Privacy Policy</span> 
              &{" "}
              <span className="text-orange-500 cursor-pointer hover:underline">Terms of Use</span>.
            </p>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-2 rounded-md hover:bg-orange-600 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default HeroSection;
