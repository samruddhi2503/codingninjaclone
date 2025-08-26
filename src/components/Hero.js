import React from "react";

const Hero = () => {
  return (
    <section className="bg-black text-white py-16 px-8 text-center">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 leading-snug">
        Restricted by opportunities? <br />
        <span className="text-orange-500">
          Get the tech career you deserve. Faster.
        </span>
      </h1>

      {/* Highlights */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div className="p-4 hover:bg-gray-800 rounded-lg transition duration-300 cursor-pointer">
          <p className="font-semibold">128% average hike via our placement cell</p>
        </div>
        <div className="p-4 hover:bg-gray-800 rounded-lg transition duration-300 cursor-pointer">
          <p className="font-semibold">1.5 Lac+ learners cracked top tech companies</p>
        </div>
        <div className="p-4 hover:bg-gray-800 rounded-lg transition duration-300 cursor-pointer">
          <p className="font-semibold">1,400+ alumni in MAANG & 103 unicorn startups</p>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-10">
        <button className="px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 transition duration-300">
          Explore Courses
        </button>
      </div>
    </section>
  );
};

export default Hero;
