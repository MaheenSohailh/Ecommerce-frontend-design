import { useRef } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";

import Bgimg from "../assets/images/supplier.jpeg"

const Sendinquiry = () => {
  const sectionRef = useRef(null);
  useScrollAnimation(sectionRef);

  return (
    <div ref={sectionRef} id="equipments" className="max-w-7xl mx-auto p-6">
      {/* Main Container */}
      <div className="relative rounded-lg overflow-hidden">
        <div className="absolute inset-0">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${Bgimg})` }}
          ></div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-400 to-cyan-500 opacity-90"></div>
        </div>

        {/* Content */}
        <div className="relative grid md:grid-cols-2 gap-8 p-8 items-center">

          {/* Left Content */}
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              An easy way to send <br />
              requests to all suppliers
            </h2>
            <p className="text-blue-100">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              sed do eiusmod tempor incididunt.
            </p>
          </div>

          {/* Right Form Card */}
          <div className="bg-white rounded-lg shadow-xl p-6 w-full md:w-[420px] justify-self-end">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Send quote to suppliers
            </h3>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="What item you need?"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                placeholder="Type more details"
                rows="3"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>

              <div className="flex gap-3">
                <input
                  type="number"
                  placeholder="Quantity"
                  className="w-2/3 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <select className="w-1/3 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Pcs</option>
                  <option>Kg</option>
                  <option>Box</option>
                </select>
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300"
              >
                Send inquiry
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Sendinquiry;