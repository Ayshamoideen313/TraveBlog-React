import React from "react";

function Cards() {
  const destinations = [
    {
      name: "Paris, France",
      img: "https://media.istockphoto.com/id/635758088/photo/sunrise-at-the-eiffel-tower-in-paris-along-the-seine.jpg?s=612x612&w=0&k=20&c=rdy3aU1CDyh66mPyR5AAc1yJ0yEameR_v2vOXp2uuMM=",
      desc: "Experience the charm of the Eiffel Tower, art museums, and romantic streets.",
      link: "https://en.parisinfo.com/",
    },
    {
      name: "Maldives",
      img: "https://media.istockphoto.com/id/1442179368/photo/maldives-island.jpg?s=612x612&w=0&k=20&c=t38FJQ6YhyyZGN91A8tpn3nz9Aqcy_aXolImsOXOZ34=",
      desc: "Crystal-clear waters, luxury resorts, and the ultimate tropical getaway.",
      link: "https://visitmaldives.com/",
    },
    {
      name: "Bali, Indonesia",
      img: "https://www.johansens.com/wp-content/uploads/2016/08/Thailand-AYANA-Estate-Bali-73-e1673272835586.jpg",
      desc: "A blend of beaches, temples, and natural beauty for an unforgettable trip.",
      link: "https://www.tripadvisor.in/Tourism-g294226-Bali-Vacations.html",
    },
    {
      name: "Switzerland",
      img: "https://www.scenic.com.au/-/media/project/scenic/scenic-tours/scenic-au/blog/3000-x-1500-header-banner/scl_swiss_alps_switzerland_001_3000x1500.jpg?h=1500&w=3000&rev=4940cd78ddff49c88cae0f7c0f67f7c0",
      desc: "Snowy mountains, scenic trains, and the breathtaking Swiss Alps.",
      link: "https://www.myswitzerland.com/en-in/",
    },
  ];

  return (
    <div className="bg-linear-to-r p-15 via-teal-700  from-blue-100" id="cards">
      {/* Section Title */}
      <h2 className="text-center text-3xl md:text-4xl font-bold text-white mb-6">
        Discover the World's Most Beautiful Destinations 🌍
      </h2>
      <p className="text-center text-gray-700 mb-10">
        Explore top travel spots around the globe and plan your next dream vacation.
      </p>

      {/* Scrolling Cards Section */}
      <div className="flex gap-6 overflow-x-auto px-6 scroll-smooth no-scrollbar pt-8 pb-8">
        {destinations.map((place, i) => (
          <div
            key={i}
            className="min-w-[280px] md:min-w-[320px] bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:scale-105 duration-300 "
          >
            <img
              src={place.img}
              alt={place.name}
              className="rounded-t-2xl h-56 w-full object-cover"
            />
            <div className="p-5 text-center">
              <h3 className="text-lg font-semibold text-teal-700">{place.name}</h3>
              <p className="text-gray-600 text-sm my-2">{place.desc}</p>
              <a
                href={place.link}
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-linear-to-r from-teal-500 to-blue-500 text-white px-4 py-2 mt-2 rounded-lg hover:from-teal-600 hover:to-blue-600 transition-all duration-300"
              >
                View More
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cards;
