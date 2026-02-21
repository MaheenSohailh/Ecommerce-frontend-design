import { useRef } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";
import logo from "../assets/images/logo-symbol.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faTwitter, faInstagram, faYoutube, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faApple, faGooglePlay } from "@fortawesome/free-brands-svg-icons";

import { useState } from "react";
import flagEn from "../assets/flag/flag3.png";
import flagEs from "../assets/images/spain.webp";
import flagFr from "../assets/flag/flag7.png";
import flagDe from "../assets/flag/flag.png";

const Footer = () => {
  const sectionRef = useRef(null);
  useScrollAnimation(sectionRef);

  return (
    <footer ref={sectionRef} id="footer" className="bg-white text-black pt-12">
      {/* Outer container responsive */}
      <div className="container mx-auto flex flex-col md:flex-row md:justify-evenly gap-10 px-5">

        {/* Column 1: Logo + Brand + Social */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center mb-2">
            <img src={logo} alt="Brand Logo" className="w-10 mr-2" />
            <h1 className="text-2xl font-bold text-blue-300">Brand</h1>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Best information about the company goes here but now lorem ipsum is used.
          </p>
          <div className="flex flex-wrap gap-3 text-lg justify-center md:justify-start">
            <a href="#" className="bg-gray-400 hover:bg-blue-400 text-white w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-300">
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
            <a href="#" className="bg-gray-400 hover:bg-pink-500 text-white w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-300">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a href="#" className="bg-gray-400 hover:bg-blue-400 text-white w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-300">
              <FontAwesomeIcon icon={faTwitter} />
            </a>
            <a href="#" className="bg-gray-400 hover:bg-red-600 text-white w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-300">
              <FontAwesomeIcon icon={faYoutube} />
            </a>
            <a href="#" className="bg-gray-400 hover:bg-blue-400 text-white w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-300">
              <FontAwesomeIcon icon={faLinkedinIn} />
            </a>
          </div>
        </div>

        {/* Grid for other columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 w-full">
          {/* Column 2: About */}
          <div>
            <h2 className="font-bold mb-4">About</h2>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-blue-400">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400">Find store</a></li>
              <li><a href="#" className="hover:text-blue-400">Categories</a></li>
              <li><a href="#" className="hover:text-blue-400">Blogs</a></li>
            </ul>
          </div>

          {/* Column 3: Partnership */}
          <div>
            <h2 className="font-bold mb-4">Partnership</h2>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-blue-400">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400">Find store</a></li>
              <li><a href="#" className="hover:text-blue-400">Categories</a></li>
              <li><a href="#" className="hover:text-blue-400">Blogs</a></li>
            </ul>
          </div>

          {/* Column 4: Information */}
          <div>
            <h2 className="font-bold mb-4">Information</h2>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-blue-400">Help Center</a></li>
              <li><a href="#" className="hover:text-blue-400">Money Refund</a></li>
              <li><a href="#" className="hover:text-blue-400">Shipping</a></li>
              <li><a href="#" className="hover:text-blue-400">Contact us</a></li>
            </ul>
          </div>

          {/* Column 5: For Users */}
          <div>
            <h2 className="font-bold mb-4">For Users</h2>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-blue-400">Login</a></li>
              <li><a href="#" className="hover:text-blue-400">Register</a></li>
              <li><a href="#" className="hover:text-blue-400">Settings</a></li>
              <li><a href="#" className="hover:text-blue-400">My Orders</a></li>
            </ul>
          </div>

          {/* Column 6: App Buttons */}
          <div className="flex flex-col space-y-4 items-center md:items-start">
            <h2 className="font-bold mb-4">Get the App</h2>
            <button className="bg-black text-white flex items-center justify-center space-x-2 py-2 px-4 rounded-xl hover:bg-gray-800 transition-colors duration-300">
              <FontAwesomeIcon icon={faApple} />
              <span>App Store</span>
            </button>
            <button className="bg-black text-white flex items-center justify-center space-x-2 py-2 px-4 rounded-xl hover:bg-gray-800 transition-colors duration-300">
              <FontAwesomeIcon icon={faGooglePlay} />
              <span>Google Play</span>
            </button>
          </div>
        </div>

      </div>

      {/* Bottom dropdown */}
      <div className="bg-gray-200 mt-8 px-5 py-3 flex justify-between items-center text-gray-800 text-sm">
        {/* Left side */}
        <span>© 2023 Ecommerce.</span>

        {/* Right side */}
        <FooterLanguageDropdown />
      </div>
    </footer>
  );
};

export default Footer;

function FooterLanguageDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState({ name: "English", flag: flagEn });

  const options = [
    { name: "English", flag: flagEn },
    { name: "Spanish", flag: flagEs },
    { name: "French", flag: flagFr },
    { name: "German", flag: flagDe },
  ];

  return (
    <div className="relative">
      {/* Selected button */}
      <button
        onClick={() => setOpen(!open)}
        className="bg-gray-200 text-gray-800 rounded px-3 py-1 flex items-center space-x-2 focus:outline-none"
      >
        <img src={selected.flag} alt={selected.name} className="h-4 w-4" />
        <span>{selected.name}</span>
        <span className="ml-1 text-xs">▼</span>
      </button>

      {/* Dropdown menu (opens upward) */}
      {open && (
        <ul className="absolute right-0 bottom-full mb-1 w-40 bg-white border rounded shadow-lg z-50">
          {options.map((option, idx) => (
            <li
              key={idx}
              className="px-4 py-2 flex items-center space-x-2 hover:bg-blue-100 cursor-pointer"
              onClick={() => {
                setSelected(option);
                setOpen(false);
              }}
            >
              <img src={option.flag} alt={option.name} className="h-4 w-4" />
              <span>{option.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}