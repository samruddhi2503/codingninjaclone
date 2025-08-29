import React, { useEffect, useState, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./CareerStats.css";

const CareerStats = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const stats = [
    { text: "9 years of transforming tech careers", highlight: "" },
    { text: "1.5 Lac+ learners cracked dream roles at top tech companies", highlight: "1.5 Lac+" },
    { text: "1,400 Alumni in MAANG & more in 103/111 Unicorns", highlight: "1,400" },
    { text: "1 Cr+ highest CTC after completing the course", highlight: "1 Cr+" },
    { text: "128% average hike via our placement cell", highlight: "128%" },
  ];

  const offerings = [
    { icon: "💬", text: "Fastest 1:1 doubt support" },
    { icon: "🎓", text: "Stanford/IIT/MAANG faculty" },
    { icon: "💼", text: "Placement assistance" },
  ];

  const scrollToOfferings = () => {
    const offeringsSection = document.getElementById("offerings");
    if (offeringsSection) {
      offeringsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="career-stats">
      <div className="stats-container" ref={containerRef}>
        {/* Central vertical timeline */}
        <div className="timeline-line">
          {stats.map((_, index) => (
            <div
              key={index}
              className={`timeline-dot ${hoveredIndex === index ? "highlight" : ""}`}
            />
          ))}
        </div>

        {/* Stats text */}
        <div className="stats-text">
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

          {/* Explore Offerings button */}
          <button
            className="explore-btn"
            data-aos="fade-up"
            data-aos-delay={1200}
            onClick={scrollToOfferings}
          >
            Explore Offerings ↑
          </button>

          {/* Feature cards below button */}
          <div className="offerings-cards">
            {offerings.map((offer, idx) => (
              <div
                key={idx}
                className="offering-card"
                data-aos="fade-up"
                data-aos-delay={1400 + idx * 200}
              >
                <span className="offering-icon">{offer.icon}</span>
                <p>{offer.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerStats;
