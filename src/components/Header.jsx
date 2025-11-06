
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-linear-to-r from-teal-700 to-blue-200 text-white shadow-lg sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between py-3 px-6">
        {/* ==== Logo ==== */}
        <a
          to="#hero"
          className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300"
        >
          <div className=" rounded-full ">
            <img
            src="https://cdn-icons-png.flaticon.com/512/6350/6350271.png"
              alt="logo"
              className="w-20 h-14 rounded-full"
            />
          </div>
          <h1 className="text-2xl font-bold tracking-wide text-white">
            Travel<span className="text-teal-300">Blog</span>
          </h1>
        </a>

        {/* ==== Navigation Links (Desktop) ==== */}
        <ul className="hidden md:flex space-x-8 text-lg font-medium">
          <li>
            <a
              href="#hero"
              className="hover:text-teal-300 transition duration-200 hover:scale-105"
            >
              Home
            </a>
          </li>
          <li>
            <a 
              href="#cards"
              className="hover:text-teal-300 transition duration-200 hover:scale-105"
            >
              Destinations
            </a>
          </li>
          <li>
            <Link
              to="/about"
              className="hover:text-teal-300 transition duration-200 hover:scale-105"
            >
              About
            </Link>
          </li>
          <li>
            <a
              href="#footer"
              className="hover:text-teal-300 transition duration-200 hover:scale-105"
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#footer"
              className="hover:text-teal-300 transition duration-200 hover:scale-105"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* ==== Buttons Section (Desktop) ==== */}
        <div className="hidden md:flex items-center space-x-4">
      
            <button className="flex items-center gap-2 border border-white px-4 py-2 rounded-md hover:bg-teal-500 hover:border-teal-300 transition duration-300">
              <i className="fa-solid fa-heart text-white"></i>
              View Favorites
            </button>


          <a  href="#cards">
            <button className="bg-teal-500 hover:bg-teal-600 px-4 py-2 rounded-md border border-transparent transition duration-300">
              Explore Now
            </button>
          </a>
        </div>

        {/* ==== Mobile Menu Icon ==== */}
        <div className="md:hidden">
          <i
            className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"} text-2xl cursor-pointer hover:text-teal-300 transition`}
            onClick={() => setIsOpen(!isOpen)}
          ></i>
        </div>
      </nav>

      {/* ==== Mobile Menu ==== */}
      {isOpen && (
        <div className="md:hidden bg-teal-800 text-center py-4 space-y-4">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block hover:text-teal-300"
          >
            Home
          </Link>
          <Link
            to="/cards"
            onClick={() => setIsOpen(false)}
            className="block hover:text-teal-300"
          >
            Destinations
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="block hover:text-teal-300"
          >
            About
          </Link>
          <Link
            to="/footer"
            onClick={() => setIsOpen(false)}
            className="block hover:text-teal-300"
          >
            Services
          </Link>
          <Link
            to="/footer"
            onClick={() => setIsOpen(false)}
            className="block hover:text-teal-300"
          >
            Contact
          </Link>
          <div className="flex flex-col gap-3 items-center pt-3">
            <Link >
              <button className="flex items-center gap-2 border border-white px-4 py-2 rounded-md hover:bg-teal-500 transition">
                <i className="fa-solid fa-heart text-white"></i>
                Favorites
              </button>
            </Link>
            <Link >
              <button className="bg-teal-500 hover:bg-teal-600 px-4 py-2 rounded-md border border-transparent transition">
                Explore Now
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
