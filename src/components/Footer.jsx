import React from "react";

export default function Footer() {
  return (
    <footer id="footer" className="bg-linear-to-r from-teal-700 to-blue-200 text-white ">
      {/* Top line separators */}
      <hr className="border-t-2 border-teal-400 mb-10" />

      {/* Main Footer Grid */}
      <div className="max-w-6xl mx-auto px-6 grid gap-8 md:grid-cols-4 sm:grid-cols-2 grid-cols-1">
        
        {/* Column 1 */}
        <div>
          <h5 className="text-xl font-semibold mb-3 flex items-center">
            <i className="fa-solid fa-play mr-2 text-teal-300"></i>
            Travel Blog
          </h5>
          <p className="text-gray-200 text-sm leading-relaxed">
            Discover the most beautiful destinations around the world. Explore, travel, and make memories.
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h5 className="text-lg font-semibold mb-3 text-teal-200">Links</h5>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Destinations</li>
            <li className="hover:text-white cursor-pointer">Gallery</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h5 className="text-lg font-semibold mb-3 text-teal-200">Guide</h5>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li className="hover:text-white cursor-pointer">Travel Tips</li>
            <li className="hover:text-white cursor-pointer">Booking</li>
            <li className="hover:text-white cursor-pointer">FAQs</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h5 className="text-lg font-semibold mb-3 text-teal-200">Contact Us</h5>

          <div className="flex mb-4">
            <input
              type="text"
              placeholder="Send feedback"
              className="w-full px-3 py-2 rounded-l-lg text-gray-800 focus:outline-none"
            />
            <button className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-r-lg">
              Send
            </button>
          </div>

          <div className="flex justify-center space-x-4 text-2xl">
            <i className="fa-brands fa-twitter hover:text-teal-300"></i>
            <i className="fa-brands fa-facebook hover:text-teal-300"></i>
            <i className="fa-solid fa-envelope hover:text-teal-300"></i>
            <i className="fa-brands fa-instagram hover:text-teal-300"></i>
          </div>
        </div>
      </div>

      {/* Bottom Separator */}
      <hr className="border-t-2 border-teal-400 mt-10 mb-4" />

      {/* Copyright */}
      <div className="text-center text-gray-200 pb-4 text-sm">
        © 2025 Travel Blog. Built with React & Tailwind CSS.
      </div>
    </footer>
  );
}
