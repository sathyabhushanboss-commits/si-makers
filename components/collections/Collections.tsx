"use client";

import { motion } from "framer-motion";

const collections = [
  {
    title: "Royal Sherwani",
    image:
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=1974",
  },
  {
    title: "Luxury Tuxedo",
    image:
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=1974",
  },
  {
    title: "Indo Western",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1974",
  },
  {
    title: "Jodhpuri Style",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1974",
  },
];

export default function Collections() {
  return (
    <section
      className="
        relative
        z-0
        section-padding
        bg-black
        overflow-hidden
      "
    >
      {/* GOLD GLOW */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-[#D4AF37]/10 blur-[150px] rounded-full" />

      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-[#D4AF37]/10 blur-[150px] rounded-full" />

      {/* GRID BACKGROUND */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.03]
          [background-image:linear-gradient(#D4AF37_1px,transparent_1px),linear-gradient(to_right,#D4AF37_1px,transparent_1px)]
          [background-size:70px_70px]
        "
      />

      <div className="container-custom relative z-10">

        {/* HEADING */}
        <div className="text-center mb-20">

          <p
            className="
              text-[#D4AF37]
              tracking-[6px]
              uppercase
              mb-5
              text-sm
            "
          >
            PREMIUM COLLECTIONS
          </p>

          <h2
            className="
              text-4xl
              md:text-5xl
              lg:text-6xl
              font-black
              leading-tight
            "
          >
            Crafted For
            <span className="text-[#D4AF37]">
              {" "}Elite Gentlemen
            </span>
          </h2>

          <p
            className="
              max-w-3xl
              mx-auto
              mt-8
              text-gray-400
              text-lg
              leading-8
            "
          >
            Explore luxury collections crafted with
            premium tailoring, royal elegance,
            and timeless sophistication.
          </p>

        </div>

        {/* GRID */}
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4
            gap-8
          "
        >

          {collections.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="
                group
                relative
                overflow-hidden
                rounded-[30px]
                border
                border-[#D4AF37]/20
                bg-[#0a0a0a]
                hover:border-[#D4AF37]
                transition-all
                duration-700
                hover:-translate-y-4
                hover:shadow-[0_0_70px_rgba(212,175,55,0.2)]
              "
            >

              {/* GOLD FRAME */}
              <div className="absolute inset-0 rounded-[30px] border border-[#D4AF37]/10 pointer-events-none z-20" />

              {/* IMAGE */}
              <div className="relative h-[500px] overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    w-full
                    h-full
                    object-cover
                    transition-all
                    duration-700
                    group-hover:scale-110
                  "
                />

                {/* DARK OVERLAY */}
                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black
                    via-black/20
                    to-transparent
                  "
                />

                {/* GOLD SHINE */}
                <div
                  className="
                    absolute
                    top-0
                    left-[-120%]
                    w-[70%]
                    h-full
                    bg-gradient-to-r
                    from-transparent
                    via-white/10
                    to-transparent
                    skew-x-12
                    transition-all
                    duration-1000
                    group-hover:left-[140%]
                  "
                />

              </div>

              {/* CONTENT */}
              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  p-7
                  w-full
                  z-10
                "
              >

                {/* GOLD LINE */}
                <div className="w-14 h-[2px] bg-[#D4AF37] mb-5 transition-all duration-500 group-hover:w-28" />

                <h3
                  className="
                    text-2xl
                    font-bold
                    tracking-[1px]
                    mb-4
                    group-hover:text-[#D4AF37]
                    transition-all
                    duration-500
                  "
                >
                  {item.title}
                </h3>

                <button
                  className="
                    w-full
                    border
                    border-[#D4AF37]/30
                    text-[#D4AF37]
                    py-3
                    rounded-full
                    font-semibold
                    tracking-[3px]
                    text-sm
                    uppercase
                    backdrop-blur-md
                    transition-all
                    duration-500
                    hover:bg-[#D4AF37]
                    hover:text-black
                  "
                >
                  Explore Collection
                </button>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}