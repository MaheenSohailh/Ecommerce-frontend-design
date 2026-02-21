import { useRef } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";
import { HiOutlineMail } from "react-icons/hi";

const Newsletter = () => {
  const sectionRef = useRef(null);
  useScrollAnimation(sectionRef);

  return (
    <div ref={sectionRef} className="bg-gray-200">
      <div className="max-w-xl mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold mb-2 text-gray-800">
          Subscribe to our newsletter
        </h1>
        <p className="text-gray-600 mb-4">
          Get daily news on upcoming offers from many suppliers all over the world
        </p>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <HiOutlineMail size={20} />
            </span>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600 transition">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;