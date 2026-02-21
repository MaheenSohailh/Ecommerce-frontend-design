import { Disclosure } from "@headlessui/react";
import { Link } from "react-router-dom";
import { Bars3Icon, XMarkIcon, EnvelopeIcon, ShoppingCartIcon, UserIcon, HeartIcon } from "@heroicons/react/24/outline";
import logo from "../assets/images/logo-symbol.png";
import ship from "../assets/flag/flag.png";
import usaFlag from "../assets/flag/flag3.png";
import ukFlag from "../assets/flag/flag9.png";
import { useState } from "react";

export default function Header() {
  const [shipOpen, setShipOpen] = useState(false);
  const [selectedShip, setSelectedShip] = useState({ name: "Ship to", flag: ship });

  const shipOptions = [
    { name: "USA", flag: usaFlag },
    { name: "UK", flag: ukFlag },
  ];


  const scrollToFooter = () => {
    const footer = document.getElementById("footer");
    if (footer) {
      footer.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Disclosure as="nav" className="bg-white shadow">
      {({ open }) => (
        <>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 justify-between items-center">

              {/* Logo + Brand */}
              <div className="flex-shrink-0 flex items-center space-x-2">
                <img src={logo} alt="Logo" className="h-8 w-auto" />
                <span className="text-blue-300 font-bold text-xl">Brand</span>
              </div>

              {/* Desktop: Search + Dropdown + Button */}
              <div className="hidden md:flex flex-1 justify-center">
                <div className="flex border-2 border-blue-500 rounded-md overflow-hidden">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="px-3 py-1 focus:outline-none flex-1"
                  />
                  <select className="px-3 py-1 border-l border-blue-300 focus:outline-none">
                    <option>All Categories</option>
                    <option>Mobile accessory</option>
                    <option>Electronics</option>
                    <option>Smartphones</option>
                    <option>Modern tech</option>
                  </select>
                  <button className="bg-blue-500 text-white px-3 py-1 hover:bg-blue-600">
                    Search
                  </button>
                </div>
              </div>

              {/* Desktop: Right side icons */}
              <div className="hidden md:flex items-center space-x-6">
                <Link to="/" className="flex flex-col items-center">
                  <UserIcon className="h-6 w-6 text-gray-600 hover:text-blue-400 transition-colors duration-200" />
                  <span className="text-xs text-gray-700">Profile</span>
                </Link>
                <Link to="/Productdetail" className="flex flex-col items-center">
                  <EnvelopeIcon className="h-6 w-6 text-gray-600 hover:text-green-400 transition-colors duration-200" />
                  <span className="text-xs text-gray-700">Messages</span>
                </Link>
                <Link to="/Products" className="flex flex-col items-center">
                  <HeartIcon className="h-6 w-6 text-gray-600 hover:text-red-400 transition-colors duration-200" />
                  <span className="text-xs text-gray-700">Orders</span>
                </Link>
                <Link to="/Mycart" className="flex flex-col items-center">
                  <ShoppingCartIcon className="h-6 w-6 text-gray-600 hover:text-yellow-400 transition-colors duration-200" />
                  <span className="text-xs text-gray-700">My Cart</span>
                </Link>
              </div>

              {/* Mobile menu button */}
              <div className="flex md:hidden">
                <Disclosure.Button className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none">
                  {open ? (
                    <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                  )}
                </Disclosure.Button>
              </div>
            </div>
          </div>

          {/* Mobile panel */}
          <Disclosure.Panel className="md:hidden px-4 pt-2 pb-3 space-y-4">
            {/* Mobile: Right side icons (centered) */}
            <div className="flex justify-center space-x-6">
              <Link to="/" className="flex flex-col items-center">
                <UserIcon className="h-6 w-6 text-gray-600" />
                <span className="text-xs text-gray-700">Profile</span>
              </Link>
              <Link to="/Productdetail" className="flex flex-col items-center">
                <EnvelopeIcon className="h-6 w-6 text-gray-600" />
                <span className="text-xs text-gray-700">Messages</span>
              </Link>
              <Link to="/Products" className="flex flex-col items-center">
                <HeartIcon className="h-6 w-6 text-gray-600" />
                <span className="text-xs text-gray-700">Orders</span>
              </Link>
              <Link to="/Mycart" className="flex flex-col items-center">
                <ShoppingCartIcon className="h-6 w-6 text-gray-600" />
                <span className="text-xs text-gray-700">My Cart</span>
              </Link>
            </div>

            {/* Mobile: Search + Dropdown + Button below icons */}
            <div className="mt-4 flex border-2 border-blue-300 rounded-md overflow-hidden">
              <input
                type="text"
                placeholder="Search..."
                className="px-3 py-1 focus:outline-none flex-1"
              />
              <select className="px-3 py-1 border-l border-blue-300 focus:outline-none">
                <option>All Categories</option>
                <option>Category 1</option>
                <option>Category 2</option>
              </select>
              <button className="bg-blue-500 text-white px-3 py-1 hover:bg-blue-600">
                Search
              </button>
            </div>
          </Disclosure.Panel>

          <hr />
          {/* ///// second  header */}
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between h-12">

            {/* Left: All Categories */}
            <div className="flex space-x-4">
              <div className="relative group inline-block">
                <button className="text-gray-700 hover:text-blue-400">
                  All Categories
                </button>

                <div
                  className="absolute left-0 mt-2 w-48 bg-white border rounded shadow-lg 
               opacity-0 invisible translate-y-2
               group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
               transition-all duration-200 z-50"
                >
                  <Link to="/" className="block px-4 py-2 hover:bg-blue-100">
                    Mobile accessory
                  </Link>

                  <Link to="/" className="block px-4 py-2 hover:bg-blue-100">
                    Electronics
                  </Link>

                  <Link to="/" className="block px-4 py-2 hover:bg-blue-100">
                    Smartphones
                  </Link>

                  <Link to="/" className="block px-4 py-2 hover:bg-blue-100">
                    Modern tech
                  </Link>

                </div>
              </div>


              {/* Links */}
              <div className="hidden sm:flex space-x-4">
                <Link to="/" className="text-gray-700 hover:text-blue-400">
                  Hot Offers
                </Link>

                <Link to="/" className="text-gray-700 hover:text-blue-400">
                  Gift Boxes
                </Link>

                <Link to="/" className="text-gray-700 hover:text-blue-400">
                  Projects
                </Link>

                <Link to="/" className="text-gray-700 hover:text-blue-400">
                  Menu Item
                </Link>

                <div className="relative group inline-block">
                  <button className="text-gray-700 hover:text-blue-400">
                    Help <span className="text-xs">▼</span>
                  </button>

                  <div className="absolute left-0 mt-1 w-48 bg-white border rounded shadow-lg 
                  opacity-0 invisible 
                  group-hover:opacity-100 group-hover:visible 
                  transition-all duration-200 z-50">
                    <button
                      onClick={scrollToFooter}
                      className="block w-full text-left px-4 py-2 hover:bg-blue-100"
                    >
                      Contact
                    </button>

                    <button
                      onClick={scrollToFooter}
                      className="block w-full text-left px-4 py-2 hover:bg-blue-100"
                    >
                      About
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Right: Language + Ship To dropdown */}
            <div className="flex space-x-4 items-center">
              <select className="px-2 py-1 bg-transparent focus:outline-none">
                <option>English, USD</option>
                <option>French, EUR</option>
              </select>

              {/* Custom Ship To Dropdown with Flags */}
              <div className="relative">
                <button
                  onClick={() => setShipOpen(!shipOpen)}
                  className="px-3 py-1 border rounded flex items-center space-x-2 hover:bg-gray-100"
                >
                  <span>{selectedShip.name}</span>
                  {selectedShip.flag && <img src={selectedShip.flag} className="h-4 w-4" />}
                </button>

                {shipOpen && (
                  <ul className="absolute right-0 mt-1 w-40 bg-white border rounded shadow-lg z-50">
                    {shipOptions.map((option, idx) => (
                      <li
                        key={idx}
                        className="px-4 py-2 flex items-center space-x-2 hover:bg-blue-100 cursor-pointer"
                        onClick={() => {
                          setSelectedShip(option);
                          setShipOpen(false);
                        }}
                      >
                        <img src={option.flag} className="h-4 w-4" />
                        <span>{option.name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

            </div>

          </div>
        </>
      )}
    </Disclosure>
  );
}