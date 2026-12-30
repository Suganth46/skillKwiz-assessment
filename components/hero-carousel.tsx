"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Banner headings live here: edit this list to change the text.
const slides = [
  { title: "Skill Assessment", image: "/images/banners/drivers-license.jpg" },
  { title: "Quiz Excellence", image: "/images/banners/pick-candidate.jpg" },
  { title: "Learning Journey", image: "/images/banners/secure-center.jpg" },
  { title: "Hiring Simplified", image: "/images/banners/skill-library.jpg" },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const go = (step: number) =>
    setCurrent((c) => (c + step + slides.length) % slides.length);

  // Restarts after every change, so a manual click gets a full 5 seconds.
  useEffect(() => {
    const timer = setTimeout(() => go(1), 5000);
    return () => clearTimeout(timer);
  }, [current]);

  const arrow =
    "absolute top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md";

  return (
    <section
      aria-roledescription="carousel"
      className="relative w-full overflow-hidden bg-white h-[360px] md:h-[calc(100vh-5rem)] md:min-h-[420px] md:max-h-[680px]"
    >
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            aria-hidden={i !== current}
            className="w-full shrink-0 h-full flex flex-col px-14 py-4"
          >
            <h2 className="text-center text-3xl md:text-4xl font-bold pb-4">
              <span className="bg-gradient-to-r from-blue-600 to-yellow-400 bg-clip-text text-transparent">
                {slide.title}
              </span>
            </h2>
            <div className="relative flex-1">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                sizes="100vw"
                loading="eager"
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>

      <button onClick={() => go(-1)} className={`${arrow} left-3`} aria-label="Previous slide">
        <ChevronLeft className="h-6 w-6 text-[#00418d]" />
      </button>
      <button onClick={() => go(1)} className={`${arrow} right-3`} aria-label="Next slide">
        <ChevronRight className="h-6 w-6 text-[#00418d]" />
      </button>

      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.title}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              i === current ? "w-8 bg-[#f73e5d]" : "w-2.5 bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
