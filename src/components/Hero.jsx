import React from "react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section id="hero"
      className="relative bg-linear-to-r from-teal-800 via-teal-600 to-blue-300 text-white h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden"
    >
      {/* Background image overlay */}
      <div   className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="Beach"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/40 to-transparent"></div>
      </div>

      {/* Hero Text */}
      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          Discover the World's Most Beautiful Destinations 🌍
        </h1>
        <p className="text-lg md:text-xl mb-6 text-blue-100">
          Adventure awaits — explore breathtaking places, cultures, and stories with us.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#cards">
            <button className="bg-teal-500 hover:bg-teal-600 text-white font-medium py-3 px-6 rounded-md shadow-lg transition duration-300">
              Explore Destinations
            </button>
          </a>
          <Link to="/about">
            <button className="bg-transparent border border-white hover:bg-white hover:text-teal-700 text-white font-medium py-3 px-6 rounded-md shadow-lg transition duration-300">
              Learn More
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
