import React, { useState } from "react";
import "./AlumniScroller.css";

const alumniData = [
  { name: "Ravi Kumar", role: "Software Engineer", company: "Google", image: "https://randomuser.me/api/portraits/men/1.jpg" },
  { name: "Priya Sharma", role: "Product Manager", company: "Microsoft", image: "https://randomuser.me/api/portraits/women/2.jpg" },
  { name: "Amit Verma", role: "Data Scientist", company: "Amazon", image: "https://randomuser.me/api/portraits/men/3.jpg" },
  { name: "Neha Singh", role: "UI/UX Designer", company: "Adobe", image: "https://randomuser.me/api/portraits/women/4.jpg" },
  { name: "Rahul Mehta", role: "Backend Developer", company: "Meta", image: "https://randomuser.me/api/portraits/men/5.jpg" },
  { name: "Sneha Gupta", role: "Frontend Developer", company: "Netflix", image: "https://randomuser.me/api/portraits/women/6.jpg" },
  { name: "Karan Patel", role: "DevOps Engineer", company: "Spotify", image: "https://randomuser.me/api/portraits/men/7.jpg" },
  { name: "Anjali Rao", role: "Business Analyst", company: "Accenture", image: "https://randomuser.me/api/portraits/women/8.jpg" },
  { name: "Vikram Yadav", role: "Cloud Engineer", company: "Oracle", image: "https://randomuser.me/api/portraits/men/9.jpg" },
  { name: "Pooja Mishra", role: "AI Engineer", company: "Tesla", image: "https://randomuser.me/api/portraits/women/10.jpg" },
  { name: "Siddharth Jain", role: "QA Engineer", company: "IBM", image: "https://randomuser.me/api/portraits/men/11.jpg" },
  { name: "Ritika Desai", role: "Scrum Master", company: "Infosys", image: "https://randomuser.me/api/portraits/women/12.jpg" },
  { name: "Aditya Nair", role: "Full Stack Developer", company: "Cognizant", image: "https://randomuser.me/api/portraits/men/13.jpg" },
  { name: "Shreya Kapoor", role: "Marketing Specialist", company: "Adobe", image: "https://randomuser.me/api/portraits/women/14.jpg" },
  { name: "Manish Sharma", role: "Cybersecurity Analyst", company: "Dell", image: "https://randomuser.me/api/portraits/men/15.jpg" },
];

const Alumni = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="alumni-container">
      <div className={`alumni-track ${hoveredIndex !== null ? "paused" : ""}`}>
        {alumniData.map((alumni, index) => (
          <div
            key={index}
            className="alumni-card"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <img src={alumni.image} alt={alumni.name} className="alumni-img" />
            <h4>{alumni.name}</h4>
            <p>{alumni.role}</p>
            <span>{alumni.company}</span>

            {/* Popup appears only on hover */}
            {hoveredIndex === index && (
              <div className="alumni-popup">
                <strong>{alumni.name}</strong>
                <p>{alumni.role}</p>
                <em>{alumni.company}</em>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Alumni;
