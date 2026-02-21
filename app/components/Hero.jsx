"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const slides = [
  {
    id: 1,
    title: "Fresh Quality Meat",
    subtitle: "Trusted Local Butchery",
    description:
      "We provide premium beef, goat, and chicken sourced fresh every day for your family.",
    image: "/hero1.jpeg",
  },
  {
    id: 2,
    title: "Hygienic & Affordable",
    subtitle: "Quality You Can Trust",
    description:
      "Our meat is handled with care, cleanliness, and fair pricing you can rely on.",
    image: "/hero2.jpeg",
  },
  {
    id: 3,
    title: "Serving Our Community",
    subtitle: "Mount Kenya Butchery",
    description:
      "From home kitchens to restaurants, we proudly serve quality meat every day.",
    image: "/hero3.jpeg",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">

      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0"
          }`}
        >
          {/* Background Image */}
          <div
            className="w-full h-full bg-cover bg-center scale-105 animate-[slowZoom_12s_linear_infinite]"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            {/* 🔥 Senior Cinematic Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/75 to-black/70 backdrop-brightness-75" />

            {/* Content */}
            <div className="relative z-20 flex items-center justify-center h-full px-4 text-center">
              <div className="max-w-2xl text-white space-y-6">

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight drop-shadow-xl">
                  {slide.title}
                </h1>

                <h2 className="uppercase tracking-widest text-sm sm:text-base text-gray-200 drop-shadow">
                  {slide.subtitle}
                </h2>

                <p className="text-base sm:text-lg text-gray-100 drop-shadow">
                  {slide.description}
                </p>

                {/* Buttons */}
                <div className="flex justify-center gap-4 pt-6 flex-wrap">

                  <Link
                    href="/about"
                    className="px-8 py-3 bg-red-600 hover:bg-red-700 transition-all duration-300 rounded-md text-sm font-semibold shadow-lg hover:scale-105"
                  >
                    About Us
                  </Link>

                  <Link
                    href="/products"
                    className="px-8 py-3 border border-white hover:bg-white hover:text-black transition-all duration-300 rounded-md text-sm font-semibold shadow-lg hover:scale-105"
                  >
                    View Products
                  </Link>

                </div>

              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Custom Animation */}
      <style jsx>{`
        @keyframes slowZoom {
          0% { transform: scale(1.05); }
          100% { transform: scale(1.15); }
        }
      `}</style>
    </section>
  );
};

export default Hero;