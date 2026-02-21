import { useRef } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";
// //////// second section /////
import Bgimg from "../assets/images/Electronics.png";
import item1 from "../assets/images/item8.jpg";
import item2 from "../assets/images/Cameras.png";
import item3 from "../assets/images/item7.png";
import item4 from "../assets/images/item10.png";
import item5 from "../assets/images/Gaming.png";
import item6 from "../assets/images/Laptops.png";
import item7 from "../assets/images/Smartphones.png";
import item8 from "../assets/images/phone.png";

const products = [
  { name: "Smart watches", price: 19, img: item1 },
  { name: "Cameras", price: 89, img: item2 },
  { name: "Headphones", price: 10, img: item3 },
  { name: "Electric kattle", price: 90, img: item4 },
  { name: "Gaming set", price: 35, img: item5 },
  { name: "Laptops & PC", price: 340, img: item6 },
  { name: "Smartphones", price: 19, img: item7 },
  { name: "Electric kettle", price: 240, img: item8 },
];

const Electronics = () => {
  const sectionRef = useRef(null);
  useScrollAnimation(sectionRef);

  return (

    ///////  second section  ///
    <div ref={sectionRef} className="max-w-6xl mx-auto mt-5 bg-white rounded-lg shadow flex flex-col md:flex-row">

      {/* Left side background image with centered text */}
      <div className="md:w-1/3 h-80 md:h-auto bg-cover bg-center opacity-85 rounded-l-lg flex flex-col justify-center items-start p-4 mb-4 md:mb-0"
        style={{ backgroundImage: `url(${Bgimg})` }}>
        <h2 className="text-xl md:text-2xl font-semibold text-black mb-4">
          Consumer <br /> electronics and <br /> gadgets
        </h2>
        <button className="bg-white text-black px-4 py-2 rounded hover:bg-blue-500 hover:text-white">
          Source now
        </button>
      </div>

      {/* Right side product grid */}
      <div className="flex flex-col md:w-2/3">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4">
          {products.map((product, idx) => (
            <div
              key={idx}
              className="border p-3 flex flex-col sm:flex-row items-center hover:shadow-lg transition"
            >
              {/* Text on Left */}
              <div className="flex flex-col text-center sm:text-left sm:mr-3 mb-2 sm:mb-0">
                <h3 className="text-sm font-medium">{product.name}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  From <br /> USD {product.price}
                </p>
              </div>

              {/* Image on Right */}
              <img
                src={product.img}
                alt={product.name}
                className="h-20 w-20 object-contain"
              />
            </div>
          ))}
        </div>
      </div>


    </div>

  );
};

export default Electronics;