import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Offerings from "./components/Offerings";
import Courses from "./components/Courses";
import CareerStats from "./components/CareerStats";
import Testimonials from "./components/Testimonials";
import WhyUs from "./components/WhyUs"; 
import AlumniScroller from "./components/AlumniScroller"; 
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <Offerings />
      <Courses />
      <Testimonials />
      <CareerStats />
      <WhyUs />
      <AlumniScroller />
      <Footer />
    </>
  );
}

export default App;
