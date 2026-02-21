import { useState, useRef } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";
import { Disclosure } from "@headlessui/react";
import { Link } from "react-router-dom";
import { FaCcVisa, FaCcMastercard, FaCcPaypal, FaApplePay } from "react-icons/fa";
import { Bars3Icon, XMarkIcon, EnvelopeIcon, ShoppingCartIcon, UserIcon, HeartIcon, ShieldCheckIcon, ChatBubbleLeftRightIcon, TruckIcon } from "@heroicons/react/24/outline";
import logo from "../assets/images/logo-symbol.png";
import img1 from "../assets/images/item1.jpg";
import img2 from "../assets/images/item5.png";
import img3 from "../assets/images/lamp.png";

//  save later ///
import Smartphones from "../assets/images/Smartphones.png";
import tech from "../assets/images/tech.png";
import watche from "../assets/images/item8.jpg";
import Laptop from "../assets/images/Laptops.png";

const Mycart = () => {
  // //// gsap animation ////
  const cartRef = useRef(null);
  const iconsRef = useRef(null);
  const savedRef = useRef(null);
  const discountRef = useRef(null);

  useScrollAnimation(cartRef);
  useScrollAnimation(iconsRef);
  useScrollAnimation(savedRef, {
    scale: 0.8,
    y: 50,
    opacity: 0
  });

  useScrollAnimation(discountRef, {
    scale: 0.8,
    y: 50,
    opacity: 0
  });

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "T-shirts with multiple colors, for men and lady",
      size: "medium",
      color: "blue",
      material: "Plastic",
      seller: "Artel Market",
      price: 78.99,
      qty: 9,
      img: img1,
    },
    {
      id: 2,
      name: "T-shirts with multiple colors, for men and lady",
      size: "medium",
      color: "blue",
      material: "Plastic",
      seller: "Best factory LLC",
      price: 39.0,
      qty: 3,
      img: img2,
    },
    {
      id: 3,
      name: "T-shirts with multiple colors, for men and lady",
      size: "medium",
      color: "blue",
      material: "Plastic",
      seller: "Artel Market",
      price: 170.5,
      qty: 1,
      img: img3,
    },
  ]);

  // ///// save later ///
  const savedItems = [
    {
      id: 1,
      price: "$99.50",
      title: "GoPro HERO6 4K Action",
      desc: "Camera - Black",
      img: Smartphones,
    },
    {
      id: 2,
      price: "$99.50",
      title: "GoPro HERO6 4K Action",
      desc: "Camera - Black",
      img: tech,
    },
    {
      id: 3,
      price: "$99.50",
      title: "GoPro HERO6 4K Action",
      desc: "Camera - Black",
      img: watche,
    },
    {
      id: 4,
      price: "$99.50",
      title: "GoPro HERO6 4K Action",
      desc: "Camera - Black",
      img: Laptop,
    },
  ];

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const removeAll = () => setCartItems([]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = 60;
  const tax = 14;
  const total = subtotal - discount + tax;

  return (
    <>
      {/* header */}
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
            </div>
          </>
        )}
      </Disclosure>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
        <h2 className="text-2xl font-semibold mb-6">My cart ({cartItems.length})</h2>

        <div ref={cartRef} className="flex flex-col lg:flex-row gap-6">
          {/* Left side: Cart items */}
          <div className="flex-1 bg-white p-4 rounded-lg shadow space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 border-b pb-4">
                <img src={item.img} alt={item.name} className="w-20 h-20 object-cover rounded" />
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    Size: {item.size}, Color: {item.color}, Material: {item.material}
                  </p>
                  <p className="text-sm text-gray-500">Seller: {item.seller}</p>
                  <div className="flex items-center gap-5 mt-2">
                    <button className="text-red-500 px-2 py-1 bg-white rounded-lg shadow border text-sm hover:bg-red-500 hover:text-white" onClick={() => removeItem(item.id)}>Remove</button>
                    <button className="text-blue-500 px-2 py-1 bg-white rounded-lg shadow border text-sm hover:bg-blue-500 hover:text-white">Save for later</button>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <select
                    value={item.qty}
                    onChange={(e) => {
                      const newQty = parseInt(e.target.value);
                      setCartItems(cartItems.map(ci => ci.id === item.id ? { ...ci, qty: newQty } : ci));
                    }}
                    className="border rounded px-2 py-1"
                  >
                    {[...Array(10).keys()].map((n) => (
                      <option key={n + 1} value={n + 1}>{n + 1}</option>
                    ))}
                  </select>
                  <p className="font-semibold mt-2">${item.price.toFixed(2)}</p>
                </div>
              </div>
            ))}

            <div className="flex justify-between mt-4">
              <Link to="/Products" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">← Back to shop</Link>
              <button className="text-red-500 bg-white shadow border px-4 py-2 rounded hover:bg-red-500 hover:text-white" onClick={removeAll}>Remove all</button>
            </div>
          </div>

          {/* Right side: Summary */}
          <div className="w-full lg:w-96 bg-white p-4 rounded-lg shadow space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Have a coupon?</label>
              <div className="flex gap-2 mt-1">
                <input type="text" placeholder="Add coupon" className="flex-1 border rounded px-2 py-1" />
                <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Apply</button>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between"><span>Subtotal:</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-red-500"><span>Discount:</span><span>-${discount.toFixed(2)}</span></div>
              <div className="flex justify-between text-green-500"><span>Tax:</span><span>+${tax.toFixed(2)}</span></div>
              <div className="flex justify-between font-semibold text-lg border-t pt-2"><span>Total:</span><span>${total.toFixed(2)}</span></div>
            </div>

            <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">Checkout</button>

            <div className="flex justify-center gap-3 mt-4 flex-wrap">

              <button className="bg-white shadow px-3 py-2 rounded-lg hover:scale-105 transition">
                <FaCcPaypal className="text-blue-600 text-2xl" />
              </button>

              <button className="bg-white shadow px-3 py-2 rounded-lg hover:scale-105 transition">
                <FaCcVisa className="text-blue-700 text-2xl" />
              </button>

              <button className="bg-white shadow px-3 py-2 rounded-lg hover:scale-105 transition">
                <FaCcMastercard className="text-red-500 text-2xl" />
              </button>

              <button className="bg-white shadow px-3 py-2 rounded-lg hover:scale-105 transition">
                <FaApplePay className="text-black text-2xl" />
              </button>

            </div>
          </div>
        </div>

        {/* icons */}
        <div ref={iconsRef} className="flex flex-col sm:flex-row justify-evenly items-center mt-8 py-4 text-gray-600 text-sm gap-3">

          {/* Secure Payment */}
          <div className="flex items-start gap-3 text-center sm:text-left">
            <ShieldCheckIcon className="h-10 w-10 text-gray-500 rounded-full bg-gray-200 p-1" />
            <div>
              <h4 className="font-semibold text-gray-800">Secure payment</h4>
              <p className="text-gray-500">Have you ever finally just</p>
            </div>
          </div>

          {/* Customer Support */}
          <div className="flex items-start gap-3 text-center sm:text-left">
            <ChatBubbleLeftRightIcon className="h-10 w-10 text-gray-500 rounded-full bg-gray-200 p-1" />
            <div>
              <h4 className="font-semibold text-gray-800">Customer support</h4>
              <p className="text-gray-500">Have you ever finally just</p>
            </div>
          </div>

          {/* Free Delivery */}
          <div className="flex items-start gap-3 text-center sm:text-left">
            <TruckIcon className="h-10 w-10 text-gray-500 rounded-full bg-gray-200 p-1" />
            <div>
              <h4 className="font-semibold text-gray-800">Free delivery</h4>
              <p className="text-gray-500">Have you ever finally just</p>
            </div>
          </div>

        </div>

        {/* save later */}
        <div ref={savedRef} className="max-w-7xl mx-auto mt-10 bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-6">Saved for later</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {savedItems.map((item) => (
              <div
                key={item.id}
                className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition"
              >
                <div className="bg-white rounded-md flex items-center justify-center h-40 mb-4">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-32 object-contain"
                  />
                </div>

                <p className="font-semibold text-gray-800">{item.price}</p>
                <p className="text-sm text-gray-700">{item.title}</p>
                <p className="text-sm text-gray-500 mb-3">{item.desc}</p>

                <button className="flex items-center gap-2 text-blue-600 text-sm border border-blue-200 px-3 py-1.5 rounded-md hover:bg-blue-50 transition">
                  <ShoppingCartIcon className="h-4 w-4" />
                  Move to cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Super discount  */}
        <div ref={discountRef} className="mb-14 mt-8 rounded-lg bg-blue-500 p-8 flex flex-col md:flex-row items-center md:justify-between space-y-4 md:space-y-0">
          {/* Text Section */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl text-white font-bold">
              Super discount on more than 100 USD
            </h2>
            <p className="text-gray-200 text-lg max-w-md mt-2">
              Have you ever finally just write dummy info
            </p>
          </div>

          {/* Button Section */}
          <div className="mt-4 md:mt-0">
            <button className="bg-orange-400 text-white font-semibold px-6 py-2 rounded-md hover:bg-black transition-colors duration-300">
              Shop Now
            </button>
          </div>
        </div>

      </div>
    </>
  )
};

export default Mycart;