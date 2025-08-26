import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./CareerStats.css";

const CareerStats = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const stats = [
    { text: "9 years of transforming tech careers", highlight: "" },
    { text: "1.5 Lac+ learners cracked dream roles at top tech companies", highlight: "1.5 Lac+" },
    { text: "1,400 Alumni in MAANG & more in 103/111 Unicorns", highlight: "1,400" },
    { text: "1 Cr+ highest CTC after completing the course", highlight: "1 Cr+" },
    { text: "128% average hike via our placement cell", highlight: "128%" },
  ];

  return (
    <section className="career-stats">
      <div className="stats-container">
        {stats.map((item, index) => {
          const hasHighlight = item.highlight && item.highlight.length > 0;

          return (
            <p
              key={index}
              className={`stat-line ${hoveredIndex === index ? "highlight" : ""}`}
              data-aos="fade-up"
              data-aos-delay={index * 200}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {hasHighlight ? (
                <>
                  {item.text.split(item.highlight)[0]}
                  <span className="highlight-number">{item.highlight}</span>
                  {item.text.split(item.highlight)[1]}
                </>
              ) : (
                item.text
              )}
            </p>
          );
        })}
      </div>
    </section>
  );
};

export default CareerStats;
