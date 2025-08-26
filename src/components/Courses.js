import React from "react";

function Courses() {
  const courses = [
    { title: "C++ Foundation", desc: "Start coding with C++ basics to advanced." },
    { title: "Java Full Stack", desc: "Master Java + Backend + Web Development." },
    { title: "Python with AI/ML", desc: "Build AI/ML projects with Python." },
    { title: "Web Development", desc: "Frontend + Backend + Database mastery." },
  ];

  return (
    <section className="py-12 px-6 bg-white text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Popular Courses</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {courses.map((course, index) => (
          <div key={index} className="p-6 border rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-orange-600">{course.title}</h3>
            <p className="mt-2 text-gray-600">{course.desc}</p>
            <button className="mt-4 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700">
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;
