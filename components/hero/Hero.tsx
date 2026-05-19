"use client";

import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

export default function Hero() {
  // SLIDES
  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=1974&auto=format&fit=crop",

      title:
        "Luxury in Every Stitch",

      subtitle:
        "UNVEILING PREMIUM MENSWEAR FOR THE MODERN GENTLEMAN",

      button:
        "Explore Collection",
    },

    {
      image:
        "https://images.unsplash.com/photo-1593032465171-8bd7b2f0ff6f?q=80&w=1974&auto=format&fit=crop",

      title:
        "Crafted For Royalty",

      subtitle:
        "HANDCRAFTED SHERWANIS DESIGNED FOR ELITE WEDDINGS",

      button:
        "View Sherwanis",
    },

    {
      image:
        "https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1974&auto=format&fit=crop",

      title:
        "Timeless Elegance",

      subtitle:
        "PREMIUM INDO WESTERNS FOR GRAND OCCASIONS",

      button:
        "Explore Indo Western",
    },

    {
      image:
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1974&auto=format&fit=crop",

      title:
        "Modern Luxury",

      subtitle:
        "EXPERIENCE BESPOKE TUXEDOS WITH PERFECT TAILORING",

      button:
        "View Tuxedos",
    },

    {
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1974&auto=format&fit=crop",

      title:
        "Luxury Redefined",

      subtitle:
        "CRAFTING ICONIC LOOKS FOR THE ELITE GENERATION",

      button:
        "Discover Style",
    },

    {
      image:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1974&auto=format&fit=crop",

      title:
        "The Royal Collection",

      subtitle:
        "PREMIUM WEDDING WEAR FOR UNFORGETTABLE MOMENTS",

      button:
        "Shop Wedding Wear",
    },

    {
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1974&auto=format&fit=crop",

      title:
        "Elite Fashion",

      subtitle:
        "LUXURY FOOTWEAR AND ACCESSORIES FOR MODERN MEN",

      button:
        "Explore Accessories",
    },

    {
      image:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1974&auto=format&fit=crop",

      title:
        "Designed To Impress",

      subtitle:
        "WHERE PREMIUM FABRICS MEET MASTER CRAFTSMANSHIP",

      button:
        "Discover More",
    },

    {
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1974&auto=format&fit=crop",

      title:
        "Luxury Beyond Fashion",

      subtitle:
        "CUSTOM STITCHING FOR THE PERFECT GENTLEMAN LOOK",

      button:
        "Book Consultation",
    },

    {
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1974&auto=format&fit=crop",

      title:
        "The Art Of Style",

      subtitle:
        "EXCLUSIVE DESIGNS CREATED FOR ROYAL EXPERIENCES",

      button:
        "View Collections",
    },
  ];

  const [currentSlide, setCurrentSlide] =
    useState(0);

  // AUTO SLIDE
  useEffect(() => {
    const interval =
      setInterval(() => {
        setCurrentSlide(
          (prev) =>
            (prev + 1) %
            slides.length
        );
      }, 5000);

    return () =>
      clearInterval(interval);
  }, []);

  // NEXT SLIDE
  const nextSlide = () => {
    setCurrentSlide(
      (prev) =>
        (prev + 1) %
        slides.length
    );
  };

  // PREVIOUS SLIDE
  const prevSlide = () => {
    setCurrentSlide(
      (prev) =>
        prev === 0
          ? slides.length - 1
          : prev - 1
    );
  };

  return (
    <section
      className="
      relative
      h-screen
      overflow-hidden
    "
    >
      {/* SLIDES */}
      {slides.map(
        (slide, index) => (
          <div
            key={index}
            className={`
            absolute
            inset-0
            duration-1000
            transition-opacity
            ${
              currentSlide ===
              index
                ? "opacity-100 z-10"
                : "opacity-0 z-0"
            }
          `}
          >
            {/* IMAGE */}
            <img
              src={slide.image}
              alt={slide.title}
              className="
              w-full
              h-full
              object-cover
            "
            />

            {/* LEFT DARK OVERLAY */}
            <div
              className="
              absolute
              inset-0
              bg-gradient-to-r
              from-black
              via-black/70
              to-transparent
            "
            />

            {/* CONTENT */}
            <div
              className="
              absolute
              inset-0
              flex
              items-center
              px-[8%]
            "
            >
              <div
                className="
                max-w-3xl
              "
              >
                {/* SMALL TEXT */}
                <p
                  className="
                  text-[#D4AF37]
                  tracking-[6px]
                  text-sm
                  mb-6
                "
                >
                  SI MAKERS
                </p>

                {/* TITLE */}
                <h1
                  className="
                  text-5xl
                  md:text-7xl
                  lg:text-8xl
                  heading-font
                  font-bold
                  leading-tight
                  mb-6
                "
                >
                  {slide.title}
                </h1>

                {/* LINE */}
                <div
                  className="
                  w-40
                  h-[2px]
                  bg-[#D4AF37]
                  mb-6
                "
                />

                {/* SUBTITLE */}
                <p
                  className="
                  text-gray-300
                  text-lg
                  md:text-xl
                  tracking-[4px]
                  leading-relaxed
                  mb-10
                  max-w-2xl
                "
                >
                  {slide.subtitle}
                </p>

                {/* BUTTON */}
                <Link href="/collections">
                  <button
                    className="
                    bg-[#D4AF37]
                    text-black
                    px-10
                    py-4
                    rounded-full
                    font-semibold
                    hover:opacity-90
                    duration-300
                  "
                  >
                    {slide.button}
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )
      )}

      {/* LEFT ARROW */}
      <button
        onClick={prevSlide}
        className="
        absolute
        left-6
        top-1/2
        -translate-y-1/2
        z-20
        text-white
      "
      >
        <ChevronLeft size={60} />
      </button>

      {/* RIGHT ARROW */}
      <button
        onClick={nextSlide}
        className="
        absolute
        right-6
        top-1/2
        -translate-y-1/2
        z-20
        text-white
      "
      >
        <ChevronRight size={60} />
      </button>

      {/* DOTS */}
      <div
        className="
        absolute
        bottom-10
        left-1/2
        -translate-x-1/2
        flex
        gap-4
        z-20
      "
      >
        {slides.map(
          (_, index) => (
            <button
              key={index}
              onClick={() =>
                setCurrentSlide(
                  index
                )
              }
              className={`
              w-4
              h-4
              rounded-full
              duration-300
              ${
                currentSlide ===
                index
                  ? "bg-[#D4AF37] scale-125"
                  : "bg-white/40"
              }
            `}
            />
          )
        )}
      </div>
    </section>
  );
}