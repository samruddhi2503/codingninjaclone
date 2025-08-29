import React from "react";

const offeringsData = [
  {
    id: 1,
    title: "Job Bootcamp",
    tag: "For graduates",
    courses: [
      {
        name: "Full Stack Web Development with GenAI",
        hours: "140+ Hrs of content",
        problems: "600+ Problems",
        learners: "10k+ Learners",
        icon: "💻",
      },
      {
        name: "Data Analytics with GenAI",
        hours: "100+ Hrs of content",
        problems: "300+ Problems",
        learners: "2000+ Learners",
        icon: "📊",
      },
    ],
  },
  {
    id: 2,
    title: "IIT Certifications",
    tag: "For professionals",
    courses: [
      {
        name: "Machine Learning & AI Certification",
        hours: "120+ Hrs of content",
        problems: "400+ Problems",
        learners: "5000+ Learners",
        icon: "🤖",
      },
      {
        name: "Data Science with Python",
        hours: "100+ Hrs of content",
        problems: "350+ Problems",
        learners: "4000+ Learners",
        icon: "📈",
      },
    ],
  },
  {
    id: 3,
    title: "New Launches",
    tag: "Latest",
    courses: [
      {
        name: "Cloud Computing with AWS",
        hours: "90+ Hrs of content",
        problems: "250+ Problems",
        learners: "1500+ Learners",
        icon: "☁️",
      },
      {
        name: "Blockchain Development",
        hours: "80+ Hrs of content",
        problems: "200+ Problems",
        learners: "1000+ Learners",
        icon: "🔗",
      },
    ],
  },
];

const Offerings = () => {
  return (
    <div
      id="offerings"
      className="relative bg-white py-20 px-10 scroll-mt-20" // scroll-mt ensures padding after scroll
    >
      <h2 className="text-5xl font-bold text-gray-200 text-center mb-20">
        OUR OFFERINGS
      </h2>

      <div className="relative flex flex-col items-start">
        {/* Vertical Line */}
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-300"></div>

        {offeringsData.map((section) => (
          <div key={section.id} className="flex items-start mb-20 relative">
            {/* Timeline Node */}
            <div className="w-6 h-6 rounded-full bg-orange-500 relative z-10 mt-2"></div>

            {/* Content */}
            <div className="ml-12 w-full">
              <h3 className="text-2xl font-semibold text-gray-800 flex items-center gap-4">
                {section.title}
                <span className="bg-gray-100 text-sm px-3 py-1 rounded-full">
                  {section.tag}
                </span>
              </h3>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                {section.courses.map((course, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{course.icon}</span>
                      <h4 className="text-lg font-semibold">{course.name}</h4>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <p>{course.hours}</p>
                      <p>{course.problems}</p>
                      <p>{course.learners}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offerings;
