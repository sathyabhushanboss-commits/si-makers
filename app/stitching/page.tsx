"use client";

import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

import {
  Sparkles,
  Gem,
  Shirt,
} from "lucide-react";

import { motion } from "framer-motion";

const services = [
  {
    icon: <Shirt size={34} />,
    title: "Wedding Collection",
  },
  {
    icon: <Gem size={34} />,
    title: "Luxury Suits",
  },
  {
    icon: <Sparkles size={34} />,
    title: "Royal Styling",
  },
];

const marqueeItems = [
  "Custom Stitching",
  "Luxury Tailoring",
  "Premium Wedding Wear",
  "Modern Gentlemen",
  "Elite Fashion",
  "Luxury Suits",
  "Royal Collection",
  "Designer Wear",
];

export default function StitchingPage() {
  return (
    <main className="bg-black text-white min-h-screen overflow-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative flex items-center justify-center overflow-hidden pt-[140px]">

        {/* BACKGROUND */}
        <div className="absolute inset-0 bg-black" />

        {/* GOLD GLOW */}
        <motion.div
          animate={{
            opacity: [0.4, 0.7, 0.4],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[-250px] left-[-200px] w-[700px] h-[700px] rounded-full bg-[#D4AF37]/10 blur-[180px]"
        />

        <motion.div
          animate={{
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-300px] right-[-200px] w-[700px] h-[700px] rounded-full bg-[#D4AF37]/10 blur-[180px]"
        />

        {/* GRID */}
        <div className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(#D4AF37_1px,transparent_1px),linear-gradient(to_right,#D4AF37_1px,transparent_1px)] [background-size:80px_80px]" />

        {/* CONTENT */}
        <div className="relative z-10 max-w-[1600px] mx-auto px-5 sm:px-8 md:px-12 lg:px-20 text-center py-16 sm:py-20 md:py-28 lg:py-32">

          {/* SUBTITLE */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[#D4AF37] tracking-[6px] sm:tracking-[8px] uppercase text-xs sm:text-sm mb-6"
          >
            Custom Stitching
          </motion.p>

          {/* TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-bold leading-[1.1] sm:leading-[1.05] text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
          >
            Designed For
            <br />

            <span className="text-[#D4AF37]">
              Confidence
            </span>

            <br />

            Tailored For
            <br />

            <span className="text-[#D4AF37]">
              Perfection
            </span>
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 1,
            }}
            className="max-w-4xl mx-auto mt-8 sm:mt-10 text-gray-300 leading-7 sm:leading-9 text-sm sm:text-base md:text-lg lg:text-xl px-4"
          >
            From elegant wedding collections
            to premium formal wear, SI Makers
            delivers luxury fashion crafted
            for gentlemen who appreciate
            timeless sophistication and
            premium quality.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.6,
              duration: 1,
            }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-10 sm:mt-14"
          >

            <button className="bg-[#D4AF37] text-black px-8 sm:px-10 py-3 sm:py-4 uppercase tracking-[2px] sm:tracking-[3px] text-sm sm:text-base font-semibold transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(212,175,55,0.5)]">
              Explore Collection
            </button>

            <button className="border border-[#D4AF37] text-[#D4AF37] px-8 sm:px-10 py-3 sm:py-4 uppercase tracking-[2px] sm:tracking-[3px] text-sm sm:text-base font-semibold transition-all duration-500 hover:bg-[#D4AF37] hover:text-black">
              Book Appointment
            </button>

          </motion.div>

        </div>
      </section>

      {/* MARQUEE */}
      <section className="relative overflow-hidden bg-[#D4AF37]">

        <motion.div
          animate={{
            x: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex min-w-[165%] whitespace-nowrap py-4 sm:py-6"
        >

          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 sm:gap-6 text-black font-semibold text-lg sm:text-2xl uppercase tracking-[2px] sm:tracking-[4px] mx-8 sm:mx-14"
            >
              <span>{item}</span>

              <span className="text-black/40 text-2xl sm:text-3xl">
                ✦
              </span>
            </div>
          ))}

        </motion.div>

      </section>

      {/* SERVICES */}
      <section className="relative overflow-hidden">

        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#D4AF37]/5 blur-[120px]" />

        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 md:px-12 lg:px-20 relative z-10">

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-center pt-20 sm:pt-24 md:pt-28 lg:pt-32"
          >

            <p className="text-[#D4AF37] tracking-[6px] sm:tracking-[8px] uppercase text-xs sm:text-sm mb-6">
              Premium Tailoring Experience
            </p>

            <h2 className="font-bold leading-[1.1] sm:leading-[1.05] text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              Luxury Precision
              <br />

              <span className="text-[#D4AF37]">
                Elite Finishing
              </span>
            </h2>

          </motion.div>

          {/* CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-16 sm:mt-20 pb-20 sm:pb-24 md:pb-28 lg:pb-32">

            {services.map((item, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                viewport={{
                  once: false,
                  amount: 0.3,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  y: {
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                    ease: "easeInOut",
                  },
                }}
                className="group relative overflow-hidden border border-[#D4AF37]/10 rounded-[30px] sm:rounded-[35px] bg-black/60 backdrop-blur-xl p-8 sm:p-12 text-center transition-all duration-700 hover:border-[#D4AF37] hover:shadow-[0_0_60px_rgba(212,175,55,0.2)]"
              >

                {/* GLOW */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-[#D4AF37]/10 to-transparent"
                  animate={{
                    opacity: [0, 0.05, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                />

                {/* CONTENT */}
                <div className="relative z-10 flex flex-col items-center">

                  <motion.div
                    className="text-[#D4AF37] mb-6"
                    animate={{
                      rotate: [0, 5, 0, -5, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  >
                    {item.icon}
                  </motion.div>

                  <motion.h3
                    className="text-2xl sm:text-3xl font-semibold"
                    animate={{
                      letterSpacing: [
                        "0px",
                        "1px",
                        "0px",
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  >
                    {item.title}
                  </motion.h3>

                </div>

              </motion.div>
            ))}

          </div>

        </div>

      </section>

      <Footer />
    </main>
  );
}