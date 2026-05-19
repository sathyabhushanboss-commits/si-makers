"use client";

import {
  useEffect,
  useState,
} from "react";

export default function Highlights() {
  const items = [
    "HONEST CUSTOMIZED",
    "PREMIUM QUALITY",
    "REAL IN-HOUSE STITCHING",
    "LUXURY CLIENT REVIEWS",
    "CLIENTS LOVE OUR OUTFITS",
    "PREMIUM PRICES",
    "GREAT QUALITY FOR EVERY CLIENT",
    "LUXURY DROP SHIPPING",
    "NEW TRENDING OUTFITS",
    "EXCLUSIVE FABRIC COLLECTIONS",
  ];

  const [activeIndex, setActiveIndex] =
    useState(0);

  // AUTO LOOP
  useEffect(() => {
    const interval =
      setInterval(() => {
        setActiveIndex(
          (prev) =>
            (prev + 1) %
            items.length
        );
      }, 1400);

    return () =>
      clearInterval(interval);
  }, []);

  return (
    <section
      className="
      relative
      py-28
      px-[5%]
      overflow-hidden
      bg-black
    "
    >
      {/* GOLD BACKGROUND GLOW */}
      <div
        className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[900px]
        h-[900px]
        bg-[#D4AF37]/20
        blur-[180px]
        rounded-full
      "
      />

      {/* HEADER */}
      <div
        className="
        relative
        z-10
        text-center
        mb-24
      "
      >
        <p
          className="
          text-[#D4AF37]
          tracking-[8px]
          text-sm
          mb-6
          font-semibold
        "
        >
          WHY SI MAKERS
        </p>

        <h2
          className="
          text-5xl
          lg:text-7xl
          heading-font
          font-bold
          text-[#D4AF37]
          leading-tight
        "
        >
          Premium Luxury
          Experience
        </h2>
      </div>

      {/* DESKTOP PREMIUM GRID */}
      <div
        className="
        hidden
        lg:grid
        grid-cols-5
        gap-8
        relative
        z-10
      "
      >
        {items.map((item, index) => {
          const isActive =
            activeIndex === index;

          return (
            <div
              key={index}
              className={`
              relative
              h-[240px]
              rounded-[18px]
              border
              overflow-visible
              duration-700
              transition-all
              flex
              flex-col
              items-center
              justify-center
              text-center
              px-6
              ${
                isActive
                  ? `
                    bg-[#D4AF37]
                    border-[#D4AF37]
                    text-black
                    scale-110
                    rotate-[15deg]
                    shadow-[0_0_80px_rgba(212,175,55,0.7)]
                    z-30
                  `
                  : `
                    bg-[#111111]
                    border-[#D4AF37]/20
                    text-white
                    scale-95
                    rotate-0
                    z-10
                  `
              }
            `}
            >
              {/* INNER GOLD SHINE */}
              {isActive && (
                <div
                  className="
                  absolute
                  inset-0
                  rounded-[18px]
                  bg-gradient-to-br
                  from-white/30
                  via-transparent
                  to-transparent
                "
                />
              )}

              {/* NUMBER */}
              <h3
                className="
                text-7xl
                heading-font
                font-bold
                mb-6
                relative
                z-10
              "
              >
                {index + 1}
              </h3>

              {/* TEXT */}
              <p
                className="
                text-lg
                font-bold
                leading-relaxed
                relative
                z-10
              "
              >
                {item}
              </p>
            </div>
          );
        })}
      </div>

      {/* MOBILE PREMIUM STACK */}
      <div
        className="
        lg:hidden
        relative
        z-10
        h-[420px]
        flex
        items-center
        justify-center
        overflow-hidden
      "
      >
        {items.map((item, index) => {
          const offset =
            (index -
              activeIndex +
              items.length) %
            items.length;

          return (
            <div
              key={index}
              className={`
              absolute
              w-[90%]
              rounded-[18px]
              p-10
              duration-700
              transition-all
              border
              overflow-visible
              ${
                offset === 0
                  ? `
                    z-30
                    scale-100
                    opacity-100
                    translate-y-0
                    rotate-0
                    bg-[#D4AF37]
                    border-[#D4AF37]
                    shadow-[0_0_80px_rgba(212,175,55,0.6)]
                  `
                  : offset === 1
                  ? `
                    z-20
                    scale-95
                    opacity-60
                    translate-y-8
                    rotate-[5deg]
                    bg-[#111111]
                    border-[#D4AF37]/20
                  `
                  : offset === 2
                  ? `
                    z-10
                    scale-90
                    opacity-30
                    translate-y-16
                    rotate-[-5deg]
                    bg-[#111111]
                    border-[#D4AF37]/10
                  `
                  : `
                    opacity-0
                    scale-75
                  `
              }
            `}
            >
              {/* GOLD SHINE */}
              {offset === 0 && (
                <div
                  className="
                  absolute
                  inset-0
                  rounded-[18px]
                  bg-gradient-to-br
                  from-white/30
                  via-transparent
                  to-transparent
                "
                />
              )}

              {/* NUMBER */}
              <h3
                className={`
                text-7xl
                heading-font
                font-bold
                mb-8
                relative
                z-10
                ${
                  offset === 0
                    ? "text-black"
                    : "text-[#D4AF37]"
                }
              `}
              >
                {index + 1}
              </h3>

              {/* TEXT */}
              <p
                className={`
                text-2xl
                font-bold
                leading-relaxed
                relative
                z-10
                ${
                  offset === 0
                    ? "text-black"
                    : "text-white"
                }
              `}
              >
                {item}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}