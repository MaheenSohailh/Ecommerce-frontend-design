import { useRef } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";
import {
    MdSearch,
    MdInventory2,
    MdSend,
    MdSecurity
} from "react-icons/md";

import services1 from "../assets/images/services1.png";
import services2 from "../assets/images/services2.png";
import services3 from "../assets/images/services3.png";
import services4 from "../assets/images/services4.png";

const cards = [
    { img: services1, icon: MdSearch, title: <>Source from <br /> Industry Hubs</> },
    { img: services2, icon: MdInventory2, title: <>Customize Your <br /> Products</> },
    { img: services3, icon: MdSend, title: <>Fast, reliable shipping <br /> by ocean or air</> },
    { img: services4, icon: MdSecurity, title: <>Product monitoring <br /> and inspection</> },
];

const Services = () => {
    const sectionRef = useRef(null);
    useScrollAnimation(sectionRef);

    return (
        <div ref={sectionRef} className="max-w-7xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8">Our extra services</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {cards.map((card, index) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={index}
                            className="relative bg-white rounded-lg shadow-md overflow-hidden flex flex-col hover:shadow-xl transition duration-300"
                        >
                            {/* Image */}
                            <div className="relative w-full h-40">
                                <img
                                    src={card.img}
                                    alt="service"
                                    className="absolute top-0 left-0 w-full h-full
                                     object-cover brightness-50 transition-all duration-300 
                                     ease-in-out hover:scale-110 "
                                />

                                {/* Dynamic Icon */}
                                <Icon
                                    className="absolute bottom-0 right-4 translate-y-1/2 
                                         bg-blue-200 
                                         w-12 h-12 p-3 
                                         rounded-full 
                                         cursor-pointer
                                         text-dark 
                                         border-2 border-white 
                                         transition-all duration-300 ease-in-out
                                         hover:scale-110 
                                         hover:bg-blue-300"
                                />
                            </div>

                            {/* Heading */}
                            <div className="p-4 border-l-2 border-r-2 border-b-2 border-gray-300 rounded-b-lg">
                                <h2 className="text-lg font-semibold text-gray-800 whitespace-pre-line">{card.title}</h2>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Services;