import React from "react";
import { Link } from "react-router-dom";
export default function AboutPage() {
  return (
    
    <section
      id="about"
      className="bg-linear-to-b from-blue-100 via-teal-50 to-white pt-10  text-center"
    >



      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-teal-700 mb-6">
          About <span className="text-blue-600">TravelBlog</span>
        </h2>

        <p className="text-gray-700 text-lg leading-relaxed mb-8">
          Welcome to <span className="font-semibold text-teal-600">TravelBlog</span> — your
          gateway to discovering the world’s most breathtaking destinations 🌍.
          Whether you dream of exploring tropical islands, snow-capped mountains,
          or vibrant cities, we bring you curated travel guides, tips, and stories
          to inspire your next adventure.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-8">
          Our goal is to make travel planning easy and exciting by providing
          destination insights, cultural highlights, and stunning photography that
          capture the essence of each location.
        </p>

        <div className="bg-linear-to-r from-teal-600 to-blue-500 text-white py-6 px-8 rounded-2xl shadow-lg inline-block mt-4">
          <h3 className="text-2xl font-semibold mb-2">“Travel far. Discover more. Live fully.”</h3>
          <p className="text-sm text-blue-100">
            – The TravelBlog Team
          </p>
        </div>
        <div>
        <Link
            to="/"
            className="inline-flex items-center gap-2 text-teal-700 font-semibold hover:bg-blue-200 p-1 border-0 transition duration-200"
          >
           <i class="fa-solid fa-arrow-left"></i>
            Go Back to Home Page
          </Link>     
        </div>
         
           </div>

      <div>
    <img className="w-full h-[50vh] mt-10"
     src="https://i.natgeofe.com/n/fba4cbb4-6a7f-4a4d-9e32-9f691cef8856/higts_southafrica_8502902-Edit_HR.jpg" alt="" />
    </div>
    </section>
  );
}
