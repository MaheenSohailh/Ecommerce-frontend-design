import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import bgHero from "../assets/images/bghero.png";
import maleImg from "../assets/images/man.png";
import femaleImg from "../assets/images/girl.png";
import defaultImg from "../assets/images/user.png";
import { UserIcon } from "@heroicons/react/24/outline";

const categories = [
  "Automobiles",
  "Clothes and wear",
  "Home interiors",
  "Computer and tech",
  "Tools, equipments",
  "Sports and outdoor",
  "Animal and pets",
  "Machinery tools",
  "More category",
];

const Hero = () => {
  const leftRef = useRef(null);
  const bannerRef = useRef(null);
  const rightRef = useRef(null);
  const modalRef = useRef(null);
  const navigate = useNavigate();
  const [active, setActive] = useState("Automobiles");
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    gender: "male",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const leftItems = gsap.utils.toArray(leftRef.current.querySelectorAll("li"));
      const rightItems = gsap.utils.toArray(rightRef.current.children);

      // 🔹 Left sidebar - dar ke slide + fade + pop
      gsap.from(leftItems, {
        x: -60,           // thoda zyada slide
        opacity: 0,
        scale: 0.8,       // chhota start → pop effect
        stagger: 0.08,    // ek-ek thoda delay
        duration: 1,      // thoda lamba → smooth
        ease: "back.out(1.7)",  // pop feel
      });

      // 🔹 Center banner - smooth + dar ke
      gsap.from(bannerRef.current, {
        y: 50,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: "back.out(1.7)",
      });

      // 🔹 Right sidebar - slide + fade + pop
      gsap.from(rightItems, {
        x: 60,
        opacity: 0,
        scale: 0.8,
        stagger: 0.1,
        duration: 1,
        ease: "back.out(1.7)",
      });
    });

    return () => ctx.revert();
  }, []);


  // 🔹 GSAP modal animation
  useEffect(() => {
    if (isOpen && modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
      );
    }
  }, [isOpen]);

  const handleLogin = (e) => {
    e.preventDefault();
    setUser({
      name: form.name,
      email: form.email,
      gender: form.gender,
    });
    setIsOpen(false);
    setForm({ name: "", email: "", password: "", gender: "male" });
  };

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  return (
    <div className="p-5">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">

        {/* LEFT SIDEBAR */}
        <div ref={leftRef} className="lg:col-span-2 w-48">
          <ul className="space-y-1 text-gray-600">
            {categories.map((item, index) => (
              <li
                key={index}
                onClick={() => {
                  setActive(item);
                  switch (item) {
                    case "Automobiles": navigate("/products/automobiles"); break;
                    case "Clothes and wear": navigate("/products/clothes"); break;
                    case "Home interiors": navigate("/Products"); break;
                    case "Computer and tech": navigate("/Products"); break;
                    case "Tools, equipments": navigate("/#equipments"); break;
                    case "Sports and outdoor": navigate("/#outdoor"); break;
                    case "Animal and pets": navigate("/products/animal-pets"); break;
                    case "Machinery tools": navigate("/products/machinery"); break;
                    case "More category": navigate("/#Recommended-tems"); break;
                    default: navigate("/products"); break;
                  }
                }}
                className={`ps-3 py-2 rounded-md cursor-pointer transition-colors duration-200
                   ${active === item
                    ? "bg-blue-100 text-black font-medium"
                    : "hover:bg-gray-100"
                  }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CENTER BANNER */}
        <div ref={bannerRef} className="lg:col-span-7 ps-3 overflow-hidden">
          <div
            className="h-full p-10 pt-20 flex flex-col items-start bg-cover bg-center bg-no-repeat relative"
            style={{
              backgroundImage: `url(${bgHero})`
            }}
          >
            <div className="relative z-10">
              <p className="text-black text-3xl">Latest trending</p>
              <h2 className="text-4xl font-bold mb-4 text-black">
                Electronic items
              </h2>
              <button className="bg-white px-5 py-2 rounded-md shadow w-max hover:bg-blue-500 transition hover:text-white">
                Learn more
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div ref={rightRef} className="lg:col-span-3 space-y-4">

          {/* USER CARD */}
          <div className="bg-blue-50 p-4 rounded-lg shadow items-center space-x-16">
            {user ? (
              <>
                <div className="flex gap-4">
                  <img
                    src={
                      user.gender === "male"
                        ? maleImg
                        : user.gender === "female"
                          ? femaleImg
                          : defaultImg
                    }
                    alt="profile"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex flex-col">
                    <h3 className="font-semibold text-gray-800">
                      Hi, {user.name}
                    </h3>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => setUser(null)}
                  className="mt-3 w-20 bg-blue-500 text-white py-1 rounded-md hover:bg-blue-600 transition">Logout </button>
              </>
            ) : (
              <div className="w-full">
                <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-3">
                  <UserIcon className="w-12 h-12 text-gray-600 bg-blue-200 p-2 rounded-full" />
                  Hi, user! <br /> Let’s get started
                </h3>
                <a
                  href="https://chat.whatsapp.com/YOUR_GROUP_INVITE_LINK"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-block text-center bg-blue-600 text-white border border-green-500 py-2 rounded-md mt-3 hover:bg-blue-700"
                >
                  Join now
                </a>
                <button
                  onClick={() => setIsOpen(true)}
                  className="w-full bg-transparent border border-blue-600 text-blue-600 py-2 rounded-md mt-3 hover:bg-blue-600 hover:text-white transition"
                >
                  Log in
                </button>
              </div>
            )}
          </div>

          {/* ORANGE BOX */}
          <div className="bg-orange-400 text-white p-4 rounded-lg">
            <p className="font-medium">
              Get US $10 off with a new supplier
            </p>
          </div>

          {/* GREEN BOX */}
          <div className="bg-teal-400 text-white p-4 rounded-lg">
            <p className="font-medium">
              Send quotes with supplier preferences
            </p>
          </div>
        </div>
      </div>

      {/* LOGIN MODAL */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div ref={modalRef} className="bg-white w-full max-w-md p-6 rounded-lg shadow-lg relative">
            <h2 className="text-xl font-semibold mb-4">Login</h2>

            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border p-2 rounded-md"
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border p-2 rounded-md"
              />
              <input
                type="password"
                placeholder="Password"
                required
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />

              {/* Gender Selection */}
              <div className="flex items-center space-x-4 mt-2">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={form.gender === "male"}
                    onChange={(e) =>
                      setForm({ ...form, gender: e.target.value })
                    }
                  />
                  <span>Male</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={form.gender === "female"}
                    onChange={(e) =>
                      setForm({ ...form, gender: e.target.value })
                    }
                  />
                  <span>Female</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
              >
                Login
              </button>
            </form>

            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-3 text-gray-500 text-lg"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;