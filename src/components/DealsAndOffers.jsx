import React, { useState, useEffect } from "react";
import item8 from "../assets/images/item8.jpg";
import laptops from "../assets/images/Laptops.png";
import gopro from "../assets/images/Cameras.png";
import headphones from "../assets/images/Gaming.png";
import canon from "../assets/images/Canon.png";

const deals = [
  { name: "Smart watches", image: item8, discount: "-25%" },
  { name: "Laptops", image: laptops, discount: "-15%" },
  { name: "GoPro camera", image: gopro, discount: "-40%" },
  { name: "Headphones", image: headphones, discount: "-25%" },
  { name: "Canon cameras", image: canon, discount: "-25%" },
];

const DealsAndOffers = () => {

  const calculateTimeLeft = () => {
    const difference = +new Date("2026-03-01") - +new Date();
    let timeLeft = {};
    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  return (
    <div className="max-w-6xl mx-auto  mb-5 flex flex-col md:flex-row">

      {/* Left Side (Title + Timer) */}
      <div className="md:w-[32%] bg-white p-5 border border-gray-200 rounded-l-xl rounded-r-none ">
        <div className="mb-5">
          <h2 className="text-xl font-semibold">Deals and offers</h2>
          <p className="text-gray-500 text-sm">Hygiene equipments</p>
        </div>

        <div className="flex space-x-2 text-sm font-medium text-white">
          <div className="bg-gray-600 px-3 py-2 rounded text-center">
            {timeLeft.days} <br /> Days
          </div>
          <div className="bg-gray-600 px-3 py-2 rounded text-center">
            {timeLeft.hours} <br /> Hour
          </div>
          <div className="bg-gray-600 px-3 py-2 rounded text-center">
            {timeLeft.minutes} <br /> Min
          </div>
          <div className="bg-gray-600 px-3 py-2 rounded text-center">
            {timeLeft.seconds} <br /> Sec
          </div>
        </div>
      </div>

      {/* Right Side (Cards) */}
      <div className="md:w-3/4 flex flex-wrap justify-start ms">
        {deals.map((deal, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-white p-4 
             border border-gray-200 border-l-0 
             rounded-r-lg rounded-l-none 
             hover:shadow-lg transition 
             w-[48%] sm:w-[30%] md:w-40"
          >
            <img
              src={deal.image}
              alt={deal.name}
              className="h-20 md:h-24 object-contain mb-2"
            />
            <h3 className="text-sm md:text-base font-medium text-center">
              {deal.name}
            </h3>
            <span className="text-red-500 text-sm mt-1 bg-red-100 px-2 rounded-full">
              {deal.discount}
            </span>
          </div>
        ))}
      </div>

    </div>

  );
};

export default DealsAndOffers;