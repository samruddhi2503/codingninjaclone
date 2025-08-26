import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Offerings from "./components/Offerings";
import Courses from "./components/Courses";
import CareerStats from "./components/CareerStats";
import Testimonials from "./components/Testimonials";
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
      <Footer />
    </>
  );
}

export default App;
