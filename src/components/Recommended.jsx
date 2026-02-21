import { useRef } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";
import item1 from "../assets/images/item1.jpg";
import item2 from "../assets/images/item2.jpg";
import item3 from "../assets/images/item3.png";
import item4 from "../assets/images/item4.png";
import item5 from "../assets/images/item5.png";
import item6 from "../assets/images/item6.jpg";
import item7 from "../assets/images/item7.png";
import item8 from "../assets/images/item8.jpg";
import item9 from "../assets/images/item9.png";
import item10 from "../assets/images/item10.png";

// Product Data
const products = [
  { price: "$10.30", title: <>T-shirts with multiple <br /> colors, for men</>, img: item1 },
  { price: "$10.30", title: <>Brown winter coat <br /> medium size</>, img: item2 },
  { price: "$12.50", title: <>Coat for men <br /> blue color</>, img: item3 },
  { price: "$34.00", title: <>Leather wallet</>, img: item4 },
  { price: "$99.00", title: <>Jeans bag for travel <br /> for men</>, img: item5 },
  { price: "$9.99", title: <>Jeans shorts for men <br /> blue color</>, img: item6 },
  { price: "$8.99", title: <>Headset for gaming <br /> with mic</>, img: item7 },
  { price: "$10.30", title: <>Smartwatch <br /> silver color modern</>, img: item8 },
  { price: "$10.30", title: <>Africa, Mali view <br /> of African pot</>, img: item9 },
  { price: "$80.95", title: <>Arslo Sports <br /> Water Jug</>, img: item10 },
];

const Recommended = () => {
  const sectionRef = useRef(null);
  useScrollAnimation(sectionRef);

  return (
    <div ref={sectionRef} id="Recommended-tems" className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Recommended items</h1>

      {/* Product Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md overflow-hidden 
                       flex flex-col cursor-pointer border border-gray-300
                       hover:shadow-xl transition duration-300"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={product.img}
                alt="product"
                className="w-full h-50 object-cover 
                           transition duration-300 hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="p-4">
              <h2 className="text-lg font-bold text-gray-900">
                {product.price}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {product.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recommended;