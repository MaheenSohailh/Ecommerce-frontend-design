import React, { useState, useRef } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";
import { StarIcon, HeartIcon, CheckCircleIcon, GlobeAltIcon } from "@heroicons/react/24/solid";
import { ChatBubbleLeftIcon, ShoppingBagIcon } from "@heroicons/react/24/outline";
import { CheckIcon } from "@heroicons/react/24/outline";
import flag from "../assets/flag/flag.png";
import shirt from "../assets/images/shirt.jpg";
import shirt1 from "../assets/images/shirt1.jpg";
import shirt2 from "../assets/images/shirt2.jpg";
import shirt3 from "../assets/images/shirt3.jpg";
import shirt4 from "../assets/images/shirt4.jpg";
import shirt5 from "../assets/images/shirt5.jpg";
// ///section2 images ////
import img1 from "../assets/images/item3.png";
import img2 from "../assets/images/item1.jpg";
import img3 from "../assets/images/item2.jpg";
import img4 from "../assets/images/blueshirt.png";
import img5 from "../assets/images/item5.png";
import sellerimg from "../assets/images/seller.png";

/////////// relatedProducts ////
import wallet from "../assets/images/item4.png";
import Watch from "../assets/images/item8.jpg";
import Headphones from "../assets/images/item7.png";
import shorts from "../assets/images/item6.jpg";
import Jug from "../assets/images/item10.png";
import appliance from "../assets/images/appliance.jpg";


const Productdetail = () => {
  // ////////// gsap animation ////
  const detailRef = useRef(null);
  const DescriptionRef = useRef(null);
  const ProductsRef = useRef(null);
  const DiscountRef = useRef(null);

  useScrollAnimation(detailRef);
  useScrollAnimation(DescriptionRef);
  useScrollAnimation(ProductsRef, {
    scale: 0.8,
    opacity: 0,
    duration: 1
  });

  useScrollAnimation(DiscountRef, {
    scale: 0.8,
    opacity: 0,
    duration: 1
  })

  const images = [shirt, shirt1, shirt2, shirt3, shirt4, shirt5];
  const [mainImage, setMainImage] = useState(images[0]);

  // //// section 2 ///
  const [activeTab, setActiveTab] = useState("Description");

  const tabs = ["Description", "Reviews", "Shipping", "About seller"];
  const features = [
    "Some great feature name here",
    "Lorem ipsum dolor sit amet, consectetur",
    "Duis aute irure dolor in reprehenderit",
    "Some great feature name here",
  ];

  const recommendations = [
    { name: "Men Blazers Sets Elegant Formal", price: "$7.00 - $99.50", img: img1 },
    { name: "Men Shirt Sleeve Polo Contrast", price: "$7.00 - $99.50", img: img2 },
    { name: "Apple Watch Series Space Gray", price: "$7.00 - $99.50", img: img3 },
    { name: "Basketball Crew Socks Long Stuff", price: "$7.00 - $99.50", img: img4 },
    { name: "New Summer Men's castrol T-Shirts", price: "$7.00 - $99.50", img: img5 },
  ];

  // ////// reviews ///
  const reviews = [
    {
      name: "Abiha Sohail",
      rating: 5,
      comment: "Amazing product! Works exactly as described.",
      date: "Feb 15, 2026",
    },
    {
      name: "Umar Farooq",
      rating: 4,
      comment: "Good quality, but shipping took longer than expected.",
      date: "Feb 12, 2026",
    },
    {
      name: "Muhammad Ebad",
      rating: 4,
      comment: "Value for money, happy with the purchase.",
      date: "Feb 10, 2026",
    },
  ];

  // //// about seller ///
  const seller = {
    name: "Ali Traders",
    img: sellerimg,
    location: "Karachi, Pakistan",
    rating: 5,
    totalReviews: 120,
    description:
      "We are committed to providing high-quality products and fast shipping. Customer satisfaction is our top priority.",
  };

  // //////  relatedProducts /////
  const relatedProducts = [
    { name: "Leather wallet", img: wallet, price: "$10.00 - $20.00" },
    { name: "Stylish Watch", img: Watch, price: "$50.00 - $60.00" },
    { name: "Modern Headphones", img: Headphones, price: "$70.00 - $80.00" },
    { name: "Jeans shorts", img: shorts, price: "$20.00 - $30.00" },
    { name: "Water Jug", img: Jug, price: "$40.00 - $50.00" },
    { name: "Xiaomi Redmi 8 Original", img: appliance, price: "$36.00 - $40.00" },
  ];

  return (
    <>
      <div className="min-h-screen p-4 md:p-8 mx-0 md:mx-8">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-4">
          Home &gt; Clothings &gt; Men’s wear &gt; Summer clothing
        </div>

        <div ref={detailRef} className="bg-white rounded-lg shadow-sm p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* LEFT - Images */}
          <div className="lg:col-span-1">
            {/* Main Product Image */}
            <div className="border rounded-lg p-4 flex justify-center">
              <img
                src={mainImage}
                alt="product"
                className="object-contain h-72"
              />
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 mt-4">
              {images.map((img, index) => (
                <div
                  key={index}
                  className={`border rounded-md p-1 w-16 h-16 flex items-center justify-center cursor-pointer 
              hover:border-blue-500 ${mainImage === img ? "border-blue-500" : "border-gray-300"}`}
                  onClick={() => setMainImage(img)}
                >
                  <img
                    src={img}
                    alt="thumb"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* CENTER - Product Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-green-600 text-sm">
              <CheckIcon className="w-5 h-5 stroke-2" />
              In stock
            </div>

            <h2 className="text-2xl font-semibold">
              Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="text-orange-500 text-xl"> ★★★★ <span className="text-gray-300">★ </span> 9.3 </span>
              <span className="flex items-center gap-1"> •
                <ChatBubbleLeftIcon className="w-5 h-5 text-gray-500" />
                32 reviews
              </span>
              <span className="flex items-center gap-1"> •
                <ShoppingBagIcon className="w-5 h-5 text-gray-500" />
                154 sold
              </span>
            </div>

            {/* Price Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 text-center border rounded-md overflow-hidden">
              <div className="bg-red-50 p-4 border-r">
                <p className="text-red-600 font-semibold text-lg">$98.00</p>
                <p className="text-xs text-gray-500">50-100 pcs</p>
              </div>
              <div className="bg-gray-50 p-4 border-r">
                <p className="font-semibold text-lg">$90.00</p>
                <p className="text-xs text-gray-500">100-700 pcs</p>
              </div>
              <div className="bg-gray-50 p-4">
                <p className="font-semibold text-lg">$78.00</p>
                <p className="text-xs text-gray-500">700+ pcs</p>
              </div>
            </div>

            {/* Product Details */}
            <div className="grid grid-cols-2 text-sm gap-y-2 text-gray-600">

              {/* Price */}
              <span className="font-medium">Price:</span>
              <span className="text-gray-800">Negotiable</span>

              <div className="col-span-2 my-3">
                <hr />
              </div>

              {/* Type */}
              <span className="font-medium">Type:</span>
              <span>Classic shoes</span>

              {/* Material */}
              <span className="font-medium">Material:</span>
              <span>Plastic material</span>

              {/* Design */}
              <span className="font-medium">Design:</span>
              <span>Modern nice</span>

              <div className="col-span-2 my-3">
                <hr />
              </div>

              {/* Customization */}
              <span className="font-medium">Customization:</span>
              <span>Customized logo and design custom packages</span>

              {/* Protection */}
              <span className="font-medium">Protection:</span>
              <span>Refund Policy</span>

              {/* Warranty */}
              <span className="font-medium">Warranty:</span>
              <span>2 years full warranty</span>

              <div className="col-span-2 my-3">
                <hr />
              </div>

            </div>
          </div>

          {/* RIGHT - Supplier Card */}
          <div className="lg:col-span-1">
            <div className="border rounded-lg p-4 space-y-4">

              <div className="flex items-center gap-3">
                <div className="bg-blue-100 text-blue-600 w-10 h-10 flex items-center justify-center rounded-md font-bold">
                  R
                </div>
                <div>
                  <p className="font-medium text-sm">Supplier</p>
                  <p className="text-sm text-gray-600">
                    Guanjoi Trading LLC
                  </p>
                </div>
              </div>

              <div className="text-sm text-gray-600 space-y-2">
                <p className="flex gap-3"><img src={flag} className="w-4 h-4" alt="flag" /> Germany, Berlin</p>
                <p className="flex items-center gap-2 text-gray-600">
                  <CheckCircleIcon className="w-5 h-5 text-green-500" />
                  Verified Seller
                </p>

                <p className="flex items-center gap-2 text-gray-600">
                  <GlobeAltIcon className="w-5 h-5 text-blue-500" />
                  Worldwide shipping
                </p>
              </div>

              <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
                Send inquiry
              </button>

              <button className="w-full border py-2 rounded-md text-blue-600 hover:bg-blue-50">
                Seller’s profile
              </button>
            </div>

            <div className="flex items-center gap-2 text-blue-600 text-sm mt-4 cursor-pointer">
              <HeartIcon className="w-4 h-4" />
              Save for later
            </div>
          </div>
        </div>

        {/* section2 */}
        <div ref={DescriptionRef} className="flex flex-col lg:flex-row gap-6 py-5">
          {/* Left Side */}
          <div className="flex-1 bg-white p-6 rounded-lg shadow">
            {/* Tabs */}
            <div className="border-b mb-4 overflow-x-auto">
              <nav className="flex space-x-4 min-w-max">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-2 px-4 border-b-2 font-medium text-sm whitespace-nowrap ${activeTab === tab
                        ? "border-blue-500 text-blue-500"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="space-y-4 text-gray-700 text-sm">
              {activeTab === "Description" && (
                <>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    Ut enim ad minim veniam,
                    Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit
                    in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                  </p>

                  {/* Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border border-gray-200 rounded mb-4">
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="px-4 py-2 font-medium">Model</td>
                          <td className="px-4 py-2">#8786867</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-4 py-2 font-medium">Style</td>
                          <td className="px-4 py-2">Classic style</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-4 py-2 font-medium">Certificate</td>
                          <td className="px-4 py-2">ISO-898921212</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-4 py-2 font-medium">Size</td>
                          <td className="px-4 py-2">34mm x 450mm x 19mm</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-4 py-2 font-medium">Memory</td>
                          <td className="px-4 py-2">36GB RAM</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2">
                    {features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-600">
                        <CheckIcon className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {/* Reviews */}
              {activeTab === "Reviews" && (
                <div className="space-y-4 text-gray-700 text-sm">
                  {/* Overall rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          className={`w-5 h-5 ${i < 4 ? "text-yellow-400" : "text-gray-300"
                            }`} // example: 4 stars
                        />
                      ))}
                    </div>
                    <span className="text-gray-500">(12 reviews)</span>
                  </div>

                  {/* Individual reviews */}
                  <ul className="space-y-4">
                    {reviews.map((review, idx) => (
                      <li key={idx} className="border-b pb-3">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-gray-800">{review.name}</p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <StarIcon
                                key={i}
                                className={`w-4 h-4 ${i < review.rating ? "text-yellow-400" : "text-gray-300"
                                  }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm mt-1">{review.comment}</p>
                        <p className="text-gray-400 text-xs mt-1">{review.date}</p>
                      </li>
                    ))}
                  </ul>

                  {/* Optional: load more button */}
                  {reviews.length > 3 && (
                    <button className="mt-2 text-blue-500 text-sm hover:underline">
                      Load more reviews
                    </button>
                  )}
                </div>
              )}

              {/* Shipping */}
              {activeTab === "Shipping" && (
                <div className="space-y-4 text-gray-700 text-sm">
                  {/* Shipping info */}
                  <p>
                    We offer fast and reliable shipping to your location. Please see the details below:
                  </p>

                  {/* Shipping table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border border-gray-200 rounded">
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="px-4 py-2 font-medium">Shipping Method</td>
                          <td className="px-4 py-2">Standard Delivery</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-4 py-2 font-medium">Estimated Delivery</td>
                          <td className="px-4 py-2">3-7 business days</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-4 py-2 font-medium">Shipping Cost</td>
                          <td className="px-4 py-2">$5.00</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-4 py-2 font-medium">Express Option</td>
                          <td className="px-4 py-2">$15.00 (1-2 business days)</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 font-medium">International Shipping</td>
                          <td className="px-4 py-2">$25.00 (7-14 business days)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Additional info */}
                  <p className="text-gray-500 text-sm mt-2">
                    Please note that delivery times may vary due to unforeseen circumstances or customs delays for international shipments.
                  </p>
                </div>
              )}

              {/* About seller  */}
              {activeTab === "About seller" && (
                <div className="space-y-4 text-gray-700 text-sm">
                  {/* Seller Info */}
                  <div className="flex items-center gap-4">
                    <img
                      src={seller.img}
                      alt={seller.name}
                      className="w-16 h-16 rounded-full border"
                    />
                    <div>
                      <p className="font-medium text-gray-800">{seller.name}</p>
                      <p className="text-gray-500 text-sm">{seller.location}</p>
                    </div>
                  </div>

                  {/* Seller rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          className={`w-5 h-5 ${i < seller.rating ? "text-yellow-400" : "text-gray-300"
                            }`}
                        />
                      ))}
                    </div>
                    <span className="text-gray-500">({seller.totalReviews} reviews)</span>
                  </div>

                  {/* Seller description */}
                  <p className="text-gray-600 text-sm">{seller.description}</p>

                  {/* Optional: Contact or visit store */}
                  <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm">
                    Visit Store
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Recommendations */}
          <div className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="text-gray-800 font-medium mb-4">You may like</h3>
              <ul className="space-y-3">
                {recommendations.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <img src={item.img} alt={item.name} className="w-16 h-16 rounded border" />
                    <div className="flex-1 text-sm">
                      <p className="text-gray-700">{item.name}</p>
                      <p className="text-gray-500">{item.price}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* section Related Products */}
        <div ref={ProductsRef} className="my-8 rounded-lg shadow bg-white p-4">
          <h2 className="text-xl font-semibold text-gray-800 mb-5">Related Products</h2>

          {/* Marquee */}
          <div className="overflow-hidden w-full">
            <div className="flex gap-4 animate-marquee whitespace-nowrap">
              {[...relatedProducts, ...relatedProducts].map((product, idx) => (
                <div
                  key={idx}
                  className="bg-white p-2 w-28 sm:w-36 md:w-40 lg:w-44 flex-shrink-0 flex flex-col"
                >
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-32 object-cover rounded-lg shadow p-1 mb-2"
                  />
                  <p className="text-gray-700 text-sm font-medium mb-1">{product.name}</p>
                  <p className="text-gray-500 text-sm">{product.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Super discount  */}
        <div ref={DiscountRef} className="my-8 rounded-lg bg-blue-500 p-8 flex flex-col md:flex-row items-center md:justify-between space-y-4 md:space-y-0">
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
  );
};

export default Productdetail;