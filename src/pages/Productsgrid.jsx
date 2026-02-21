import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { StarIcon } from "@heroicons/react/24/solid";
import { Bars3Icon, Squares2X2Icon } from "@heroicons/react/24/outline";
import phone from "../assets/images/phone.png";
import canon from "../assets/images/Canon.png";
import smartphone from "../assets/images/Smartphones.png";
import laptop from "../assets/images/Laptops.png";
import watche from "../assets/images/item8.jpg";
import headphone from "../assets/images/item7.png";
import camera from "../assets/images/Cameras.png";


const categories = ["Mobile accessory", "Electronics", "Smartphones", "Modern tech", "Laptop & Tablets", "Gaming", "Wearables", "Home Appliances",];
const brands = ["Samsung", "Apple", "Huawei", "Poco", "Lenovo"];
const features = ["Metallic", "Plastic cover", "4G Ram", "Super power", "Large Memory"];
const manufacturers = ["Samsung", "Apple", "Sony", "Xiaomi"];


const products = [
    {
        id: 1,
        name: "Canon Cmera EOS 2000, Black 10x zoom",
        price: 998.00,
        oldPrice: 1128.0,
        image: phone,
    },
    {
        id: 2,
        name: "GoPro HERO6 4K Action Camera - Black",
        price: 998.0,
        oldPrice: 0.0,
        image: canon,
    },
    {
        id: 3,
        name: "GoPro HERO6 4K Action Camera - Black",
        price: 998.0,
        oldPrice: 0.0,
        image: smartphone,
    },
    {
        id: 4,
        name: "GoPro HERO6 4K Action Camera - Black",
        price: 998.0,
        oldPrice: 0.0,
        image: laptop,
    },
    {
        id: 5,
        name: "GoPro HERO6 4K Action Camera - Black",
        price: 998.0,
        oldPrice: 1128.0,
        image: watche,
    },
    {
        id: 6,
        name: "GoPro HERO6 4K Action Camera - Black",
        price: 998.0,
        oldPrice: 0.0,
        image: headphone,
    },
    {
        id: 7,
        name: "Canon Cmera EOS 2000, Black 10x zoom",
        price: 998.00,
        oldPrice: 1128.0,
        image: phone,
    },
    {
        id: 8,
        name: "GoPro HERO6 4K Action Camera - Black",
        price: 998.0,
        oldPrice: 0.0,
        image: camera,
    },
    {
        id: 9,
        name: "GoPro HERO6 4K Action Camera - Black",
        price: 998.0,
        oldPrice: 0.0,
        image: smartphone,
    },

];

const Products = () => {
    const [openSection, setOpenSection] = useState(null);

    const navigate = useNavigate();
    const [verifiedOnly, setVerifiedOnly] = useState(false);
    const [viewMode, setViewMode] = useState("grid");
    const [sort, setSort] = useState("Featured");

    const [selectedCategory, setSelectedCategory] = useState("");
    const [showAllCategories, setShowAllCategories] = useState(false);

    const [selectedBrand, setSelectedBrand] = useState("");
    const [showAllBrands, setShowAllBrands] = useState(false);

    const [selectedFeatures, setSelectedFeatures] = useState([]);
    const [showAllFeatures, setShowAllFeatures] = useState(false);

    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [rangeValue, setRangeValue] = useState(50);
    const [favorites, setFavorites] = useState([]);
    const [condition, setCondition] = useState("Any");
    const [ratings, setRatings] = useState([]);
    const [selectedManufacturer, setSelectedManufacturer] = useState([]);

    const handleRatingChange = (rating) => {
        if (ratings.includes(rating)) {
            setRatings(ratings.filter((r) => r !== rating));
        } else {
            setRatings([...ratings, rating]);
        }
    };

    const handleFeatureChange = (feature) => {
        if (selectedFeatures.includes(feature)) {
            setSelectedFeatures(selectedFeatures.filter((f) => f !== feature));
        } else {
            setSelectedFeatures([...selectedFeatures, feature]);
        }
    };

    const toggleFavorite = (id) => {
        if (favorites.includes(id)) {
            setFavorites(favorites.filter((fav) => fav !== id));
        } else {
            setFavorites([...favorites, id]);
        }
    };

    const displayedCategories = showAllCategories ? categories : categories.slice(0, 4);
    const displayedBrands = showAllBrands ? brands : brands.slice(0, 3);
    const displayedFeatures = showAllFeatures ? features : features.slice(0, 3);


    return (
        <div className="min-h-screen">
            <div className="max-w-7xl mx-auto px-4 py-6">

                <div className="text-gray-500 flex items-center py-2">
                    <span className="hover:underline cursor-pointer">Home</span>
                    <span className="mx-2">&rsaquo;</span>
                    <span className="hover:underline cursor-pointer"> Clothings</span>
                    <span className="mx-2">&rsaquo;</span>
                    <span className="hover:underline cursor-pointer">Men’s wear</span>
                    <span className="mx-2">&rsaquo;</span>
                    <span className="hover:underline cursor-pointer">Summer clothing</span>
                </div>

                <div className="flex flex-col md:flex-row gap-6">
                    {/* Sidebar */}
                    <aside className="w-full md:w-1/5 p-4 space-y-6">

                        {/* ===== Categories ===== */}
                        <div>
                            <h2 className="text-xl font-semibold mb-3">Category</h2>
                            <ul className="space-y-2">
                                {displayedCategories.map((cat, idx) => (
                                    <li
                                        key={idx}
                                        className={`cursor-pointer px-3 py-2 rounded-md text-sm ${selectedCategory === cat
                                            ? "bg-blue-100 text-blue-600 font-semibold"
                                            : "text-gray-700 hover:bg-gray-100"
                                            }`}
                                        onClick={() => setSelectedCategory(cat)}
                                    >
                                        {cat}
                                    </li>
                                ))}
                            </ul>
                            <button
                                className="mt-2 text-blue-500 text-sm hover:underline"
                                onClick={() => setShowAllCategories(!showAllCategories)}
                            >
                                {showAllCategories ? "Show Less" : "See All"}
                            </button>
                        </div>

                        <hr />

                        {/* ===== Brands ===== */}
                        <div>
                            <h2 className="text-xl font-semibold mb-3">Brands</h2>
                            <ul className="space-y-2">
                                {displayedBrands.map((brand, idx) => (
                                    <li key={idx}>
                                        <label className="inline-flex items-center text-sm">
                                            <input
                                                type="checkbox"
                                                className="form-checkbox h-4 w-4 text-blue-600"
                                                checked={selectedBrand === brand}
                                                onChange={() => setSelectedBrand(brand)}
                                            />
                                            <span className="ml-2 text-gray-700">{brand}</span>
                                        </label>
                                    </li>
                                ))}
                            </ul>
                            <button
                                className="mt-2 text-blue-500 text-sm hover:underline"
                                onClick={() => setShowAllBrands(!showAllBrands)}
                            >
                                {showAllBrands ? "Show Less" : "See All"}
                            </button>
                        </div>

                        <hr />

                        {/* ===== Features ===== */}
                        <div>
                            <h2 className="text-xl font-semibold mb-3">Features</h2>
                            <ul className="space-y-2">
                                {displayedFeatures.map((feature, idx) => (
                                    <li key={idx}>
                                        <label className="inline-flex items-center text-sm">
                                            <input
                                                type="checkbox"
                                                className="form-checkbox h-4 w-4 text-blue-600"
                                                checked={selectedFeatures.includes(feature)}
                                                onChange={() => handleFeatureChange(feature)}
                                            />
                                            <span className="ml-2 text-gray-700">{feature}</span>
                                        </label>
                                    </li>
                                ))}
                            </ul>
                            <button
                                className="mt-2 text-blue-500 text-sm hover:underline"
                                onClick={() => setShowAllFeatures(!showAllFeatures)}
                            >
                                {showAllFeatures ? "Show Less" : "See All"}
                            </button>
                        </div>

                        {/* ==== Price Range ==== */}
                        <hr className="text-gray my-5" />
                        <div>
                            <button
                                onClick={() => setOpenSection(openSection === "price" ? null : "price")}
                                className="flex justify-between items-center w-full font-semibold text-gray-700"
                            >
                                Price Range
                                <span>{openSection === "price" ? "▲" : "▼"}</span>
                            </button>

                            {openSection === "price" && (
                                <div className="mt-3">
                                    <input
                                        type="range"
                                        min="0"
                                        max="2000"
                                        value={rangeValue}
                                        onChange={(e) => setRangeValue(e.target.value)}
                                        className="w-full h-1 mb-4 bg-gray-300 rounded-full"
                                    />

                                    <p className="text-sm text-gray-600 mb-2">
                                        Selected Price: ${rangeValue}
                                    </p>

                                    <div className="flex gap-2 mb-4">
                                        <input
                                            type="number"
                                            placeholder="Min"
                                            className="w-1/2 p-2 border rounded"
                                            value={minPrice}
                                            onChange={(e) => setMinPrice(e.target.value)}
                                        />
                                        <input
                                            type="number"
                                            placeholder="Max"
                                            className="w-1/2 p-2 border rounded"
                                            value={maxPrice}
                                            onChange={(e) => setMaxPrice(e.target.value)}
                                        />
                                    </div>

                                    <button className="w-full bg-blue-600 text-white py-2 rounded">
                                        Apply
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* === Condition ==== */}
                        <hr className="text-gray mt-5" />
                        <div>
                            <button
                                onClick={() => setOpenSection(openSection === "condition" ? null : "condition")}
                                className="flex justify-between items-center w-full font-semibold text-gray-700"
                            >
                                Condition
                                <span>{openSection === "condition" ? "▲" : "▼"}</span>
                            </button>

                            {openSection === "condition" && (
                                <div className="mt-3 space-y-2">
                                    {["Any", "Refurbished", "Brand new", "Old items"].map((item) => (
                                        <label key={item} className="flex items-center space-x-2">
                                            <input
                                                type="radio"
                                                name="condition"
                                                value={item}
                                                checked={condition === item}
                                                onChange={() => setCondition(item)}
                                                className="h-4 w-4 text-blue-600"
                                            />
                                            <span>{item}</span>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>

                        <hr className="text-gray my-4" />
                        {/* Ratings */}
                        <div>
                            <button
                                onClick={() => setOpenSection(openSection === "ratings" ? null : "ratings")}
                                className="flex justify-between items-center w-full font-semibold text-gray-700"
                            >
                                Ratings
                                <span>{openSection === "ratings" ? "▲" : "▼"}</span>
                            </button>

                            {openSection === "ratings" && (
                                <div className="mt-3 space-y-3">
                                    {[5, 4, 3, 2].map((num) => (
                                        <label key={num} className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                checked={ratings.includes(num)}
                                                onChange={() => handleRatingChange(num)}
                                                className="h-4 w-4 text-blue-600"
                                            />
                                            <div className="flex">
                                                {Array.from({ length: 5 }).map((_, idx) => (
                                                    <StarIcon
                                                        key={idx}
                                                        className={`h-4 w-4 ${idx < num ? "text-yellow-400" : "text-gray-300"
                                                            }`}
                                                    />
                                                ))}
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Manufacturer */}
                        <hr className="text-gray mt-5" />
                        <div>
                            <button
                                onClick={() => setOpenSection(openSection === "manufacturer" ? null : "manufacturer")}
                                className="flex justify-between items-center w-full font-semibold text-gray-700"
                            >
                                Manufacturer
                                <span>{openSection === "manufacturer" ? "▲" : "▼"}</span>
                            </button>

                            {openSection === "manufacturer" && (
                                <div className="mt-3 space-y-2">
                                    {manufacturers.map((brand) => (
                                        <label key={brand} className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                checked={selectedManufacturer.includes(brand)}
                                                onChange={() =>
                                                    setSelectedManufacturer((prev) =>
                                                        prev.includes(brand)
                                                            ? prev.filter((b) => b !== brand)
                                                            : [...prev, brand]
                                                    )
                                                }
                                                className="h-4 w-4 text-blue-600"
                                            />
                                            <span>{brand}</span>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>
                    </aside>

                    {/* Product Grid */}

                    <main className="flex-1 pb-8">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white p-4 py-3 rounded-md shadow-sm space-y-2 md:space-y-0">

                            {/* Items count */}
                            <div className="text-gray-700 font-medium">
                                12,911 items in <span className="font-semibold">Mobile accessory</span>
                            </div>

                            {/* Filters and dropdown */}
                            <div className="flex items-center space-x-4">

                                {/* Verified checkbox */}
                                <label className="flex items-center space-x-2 text-gray-700 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={verifiedOnly}
                                        onChange={() => setVerifiedOnly(!verifiedOnly)}
                                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                    />
                                    <span>Verified only</span>
                                </label>

                                {/* Sort dropdown */}
                                <select
                                    value={sort}
                                    onChange={(e) => setSort(e.target.value)}
                                    className="border border-gray-300 rounded-md px-2 py-1 text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option>Featured</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Newest</option>
                                </select>

                                {/* View toggle */}
                                <div className="flex items-center space-x-2 text-gray-500">
                                    <Squares2X2Icon
                                        className={`w-6 h-6 cursor-pointer ${viewMode === "grid" ? "text-blue-600" : ""
                                            }`}
                                        onClick={() => {
                                            setViewMode("grid");
                                            navigate("/Productsgrid");
                                        }}
                                    />
                                    <Bars3Icon
                                        className={`w-6 h-6 cursor-pointer ${viewMode === "list" ? "text-blue-600" : ""
                                            }`}
                                        onClick={() => {
                                            setViewMode("list");
                                            navigate("/Products");
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 my-4">
                            {selectedBrand && (
                                <div className="flex items-center bg-white px-3 py-1 rounded border border-blue-400 text-sm">
                                    {selectedBrand}
                                    <button
                                        className="ml-1 hover:text-blue-400"
                                        onClick={() => setSelectedBrand("")}> ×
                                    </button>
                                </div>
                            )}

                            {selectedFeatures.length > 0 &&
                                selectedFeatures.map((feature, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center bg-white px-3 py-1 rounded border border-blue-400 text-sm">
                                        {feature}
                                        <button
                                            className="ml-1 hover:text-blue-400"
                                            onClick={() =>
                                                setSelectedFeatures(selectedFeatures.filter((f) => f !== feature))
                                            }> × </button>
                                    </div>
                                ))
                            }

                            {ratings.length > 0 &&
                                ratings.map((rating, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center bg-white px-3 py-1 rounded border border-blue-400 text-sm" >
                                        {rating} star
                                        <button
                                            className="ml-1 hover:text-blue-400"
                                            onClick={() =>
                                                setRatings(ratings.filter((r) => r !== rating))
                                            }> × </button>
                                    </div>
                                ))
                            }

                            {/* Clear All */}
                            {(selectedBrand || selectedFeatures.length > 0 || ratings.length > 0) && (
                                <button
                                    className="ml-2 text-blue-500 hover:underline text-sm"
                                    onClick={() => {
                                        setSelectedBrand("");
                                        setSelectedFeatures([]);
                                        setRatings([]);
                                    }}
                                >
                                    Clear all filter
                                </button>
                            )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {products.map((product) => (
                                <div
                                    key={product.id}
                                    className="flex flex-col items-end bg-white rounded-lg shadow hover:shadow-lg transition py-4"
                                >
                                    {/* Product Image */}
                                    <div className="w-full flex justify-center mb-3 pb-3 border-b">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-40 object-contain"
                                        />
                                    </div>

                                    {/* Product Info */}
                                    <div className="text-start w-full px-5">
                                        <div className="flex justify-between items-start gap-3 text-sm mb-1">
                                            <div className="gap-5 flex">
                                                <span className="text-green-600 font-bold">
                                                    ${product.price}
                                                </span>
                                                <span className="line-through text-gray-400">
                                                    ${product.oldPrice}
                                                </span>
                                            </div>

                                            {/* Favorite Icon */}
                                            <button
                                                onClick={() => toggleFavorite(product.id)}
                                                className={`text-2xl transition ${favorites.includes(product.id)
                                                    ? "text-red-500"
                                                    : "text-gray-400"
                                                    }`}
                                            >
                                                ♥
                                            </button>

                                        </div>

                                        <div className="flex justify-start text-yellow-500">
                                            ★★★★ <span className="text-gray-300">★</span>
                                            <span className="ml-2 text-yellow-500">7.5</span>
                                        </div>

                                        <h3 className="text-gray-700 mb-1">
                                            {product.name}
                                        </h3>
                                    </div>
                                </div>
                            ))}

                        </div>

                        {/* Pagination */}
                        <div className="flex justify-end mt-4 space-x-2 items-center">
                            <span>Show</span>
                            <select className="border rounded p-1">
                                <option>10</option>
                                <option>20</option>
                                <option>50</option>
                            </select>
                            <div className="flex space-x-1">
                                <button className="border rounded px-2 py-1 hover:bg-gray-200">1</button>
                                <button className="border rounded px-2 py-1 hover:bg-gray-200">2</button>
                                <button className="border rounded px-2 py-1 hover:bg-gray-200">3</button>
                            </div>
                        </div>

                    </main>

                </div>
            </div>
        </div>
    );
};

export default Products;