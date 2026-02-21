import { useRef } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";
import flag1 from "../assets/flag/flag1.png";
import flag2 from "../assets/flag/flag2.png";
import flag3 from "../assets/flag/flag3.png";
import flag4 from "../assets/flag/flag4.png";
import flag5 from "../assets/flag/flag5.png";
import flag6 from "../assets/flag/flag6.png";
import flag7 from "../assets/flag/flag7.png";
import flag8 from "../assets/flag/flag1.png";
import flag9 from "../assets/flag/flag8.png";
import flag10 from "../assets/flag/flag9.png";


// Sample data for countries
const countries = [
  { name: "Arabic Emirates", shop: "shopname.ae", img: flag1 },
  { name: "Australia", shop: "shopname.ae", img: flag2 },
  { name: "United States", shop: "shopname.ae", img: flag3 },
  { name: "Russia", shop: "shopname.ru", img: flag4 },
  { name: "Italy", shop: "shopname.it", img: flag5 },
  { name: "Denmark", shop: "denmark.com.dk", img: flag6 },
  { name: "France", shop: "shopname.com.fr", img: flag7 },
  { name: "Arabic Emirates", shop: "shopname.ae", img: flag8 },
  { name: "China", shop: "shopname.ae", img: flag9 },
  { name: "Great Britain", shop: "shopname.co.uk", img: flag10 },
];

const Country = () => {
  const sectionRef = useRef(null);
  useScrollAnimation(sectionRef);

  return (
    <div ref={sectionRef} className="max-w-7xl mx-auto p-6">
      <div className="md:flex-row gap-6">
        {/* heading */}
        <div className="md:w-1/4">
          <h1 className="text-3xl font-bold mb-8">Suppliers by region</h1>
        </div>

        {/* countries */}
        <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-8 mb-3 justify-items-center">
          {countries.map((country, index) => (
            <div key={index} className="flex items-center gap-3">
              <img
                src={country.img}
                alt={country.name}
                className="h-6"
              />

              <div className="leading-tight">
                <h2 className="font-semibold text-gray-800">
                  {country.name}
                </h2>
                <p className="text-gray-500 text-sm">
                  {country.shop}
                </p>
              </div>
            </div>

          ))}
        </div>
      </div>
    </div>
  );
};

export default Country;