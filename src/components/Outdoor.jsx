import { useRef } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";
// //////// first section /////
import outdoor from "../assets/images/outdoor.jpeg";
import item1 from "../assets/images/chair.png";
import item2 from "../assets/images/lamp.png";
import item3 from "../assets/images/dishe.png";
import item4 from "../assets/images/pot.png";
import item5 from "../assets/images/mixer.png";
import item6 from "../assets/images/Coffee.png";
import item7 from "../assets/images/appliance.jpg";
import item8 from "../assets/images/plant.png";

const products = [
    { name: "Soft chairs", price: 19, img: item1 },
    { name: "Lamp", price: 19, img: item2 },
    { name: "Kitchen dishes", price: 19, img: item3 },
    { name: "African pot", price: 19, img: item4 },
    { name: "Kitchen mixer", price: 100, img: item5 },
    { name: "Coffee maker", price: 39, img: item6 },
    { name: "Home appliance", price: 19, img: item7 },
    { name: "plants", price: 10, img: item8 },
];

const Outdoor = () => {
    const sectionRef = useRef(null);
    useScrollAnimation(sectionRef);

    return (

        //  ///////////// First section ////
        <div id="outdoor" ref={sectionRef} className="max-w-6xl mx-auto bg-white rounded-lg shadow flex flex-col md:flex-row">

            {/* Left side background image with centered text */}
            <div
                className="md:w-1/3 h-80 md:h-auto bg-cover bg-center  rounded-l-lg opacity-85 flex flex-col 
                justify-center items-start p-4 mb-4 md:mb-0"
                style={{ backgroundImage: `url(${outdoor})` }}
            >
                <h2 className="text-xl md:text-2xl font-semibold text-black mb-4">
                    Home and <br /> outdoor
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

export default Outdoor;