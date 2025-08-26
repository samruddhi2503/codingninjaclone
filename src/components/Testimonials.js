import React from "react";

const Testimonials = () => {
  const reviews = [
    { name: "Aman Sharma", text: "Coding Ninjas changed my career path!" },
    { name: "Priya Singh", text: "Amazing mentors and structured learning." },
    { name: "Rohit Gupta", text: "Best coding platform for beginners." },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-10">What Our Students Say</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {reviews.map((review, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow-lg">
            <p className="text-gray-600 italic">"{review.text}"</p>
            <h4 className="mt-4 font-semibold text-gray-900">- {review.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
