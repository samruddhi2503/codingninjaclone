import React, { useEffect, useRef, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const WhyUs = () => {
  const [animate, setAnimate] = useState(false);
  const barsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimate(true);
          } else {
            setAnimate(false); // 👈 allows re-trigger when scrolled back
          }
        });
      },
      { threshold: 0.4 }
    );

    if (barsRef.current) observer.observe(barsRef.current);

    return () => {
      if (barsRef.current) observer.unobserve(barsRef.current);
    };
  }, []);

  const scrollToOfferings = () => {
    const offeringsSection = document.getElementById("offerings");
    if (offeringsSection) {
      offeringsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-black py-20 px-10 overflow-hidden">
      {/* Top Heading */}
      <h2 className="text-center text-[13rem] font-extrabold uppercase mb-16 whyus-stroke">
        WHY US
      </h2>

      {/* Content Grid */}
      <div className="relative grid md:grid-cols-2 gap-16 items-center z-10">
        {/* Left: Video */}
        <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-700 w-[280px] mx-auto">
          <iframe
            className="w-full h-[500px] object-cover"
            src="https://www.youtube.com/embed/E4LbWOCDrBw?start=0&end=30"
            title="Ankush Singla — Coding Ninjas Intro"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          <div className="p-4 bg-black text-white">
            <h3 className="text-lg font-semibold text-orange-400">
              Ankush Singla
            </h3>
            <p className="text-sm text-gray-300 mt-1">
              Co-Founder of Coding Ninjas | Mentor
            </p>
          </div>
        </div>

        {/* Right: Feature Points */}
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-5 bg-gray-900 rounded-xl shadow hover:scale-105 transition">
            <span className="text-3xl">💬</span>
            <p className="text-lg text-white font-medium">
              Fastest 1:1 doubt support
            </p>
          </div>
          <div className="flex items-center gap-4 p-5 bg-gray-900 rounded-xl shadow hover:scale-105 transition">
            <span className="text-3xl">🎓</span>
            <p className="text-lg text-white font-medium">
              Stanford/IIT/MAANG faculty
            </p>
          </div>
          <div className="flex items-center gap-4 p-5 bg-gray-900 rounded-xl shadow hover:scale-105 transition">
            <span className="text-3xl">💼</span>
            <p className="text-lg text-white font-medium">
              Placement assistance
            </p>
          </div>
        </div>
      </div>

      {/* ✅ Comparison Section */}
      <div className="mt-24 text-center text-white">
        <h3 className="text-1.5xl font-bold text-blue-400 mb-10">
          The Coding Ninjas Advantage
        </h3>

        {/* Table */}
        <table className="w-4/5 mx-auto border-collapse text-light gray rounded-xl overflow-hidden border border-gray-700">
          <thead>
            <tr className="bg-black-800 text-gray-300">
              <td className="p-4"></td>
              <td className="p-4">Coding Ninjas</td>
              <td className="p-4">Others</td>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b border-gray-900 text-gray-300">
              <td className="p-4">Structured + Problem Solving</td>
              <td>✔</td>
              <td>✔</td>
            </tr>
            <tr className="border-b border-gray-900 text-gray-300">
              <td className="p-4">Fastest 1:1 doubt support</td>
              <td>✔</td>
              <td>✘</td>
            </tr>
            <tr className="border-b border-gray-900 text-gray-300">
              <td className="p-4">Integrated prep platform</td>
              <td>✔</td>
              <td>✘</td>
            </tr>
            <tr className="border-b border-gray-900 text-gray-300">
              <td className="p-4">Placement assistance</td>
              <td>✔</td>
              <td>✘</td>
            </tr>
          </tbody>
        </table>

        {/* Progress Bars */}
        <div
          ref={barsRef}
          className="mt-12 space-y-8 w-4/5 mx-auto"
        >
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-orange-300 font-semibold">
                Coding Ninjas
              </span>
              <span className="text-sm text-gray-400">
                Your dream role, faster and with confidence!
              </span>
            </div>
            <div className="w-full h-4 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-4 bg-gradient-to-r from-orange-500 via-pink-500 to-yellow-300 rounded-full transition-all duration-2000"
                style={{ width: animate ? "95%" : "0%" }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-400 font-semibold">Others</span>
              <span className="text-sm text-gray-500">
                Average role, under-confident
              </span>
            </div>
            <div className="w-full h-4 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-4 bg-gray-400 rounded-full transition-all duration-2000"
                style={{ width: animate ? "45%" : "0%" }}
              ></div>
            </div>
          </div>
        </div>

        {/* ✅ Explore Offerings Button */}
        <div className="mt-12">
          <button
            onClick={scrollToOfferings}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 flex items-center gap-2 mx-auto"
          >
            <FaArrowUp />
            Explore Offerings
          </button>
        </div>
      </div>

      {/* Stroke Text CSS */}
      <style>{`
        .whyus-stroke {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          color: transparent;
          -webkit-text-stroke: 0.8px rgba(235, 226, 209, 0.91);
          letter-spacing: 0.01em;
        }
        .duration-2000 {
          transition-duration: 2s;
        }
      `}</style>
    </section>
  );
};

export default WhyUs;
