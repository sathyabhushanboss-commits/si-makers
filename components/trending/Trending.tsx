"use client";

import { motion } from "framer-motion";

const trends = [
  {
    title: "Royal Wedding Collection",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1974",
  },
  {
    title: "Premium Black Tuxedo",
    image:
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=1974",
  },
  {
    title: "Luxury Indo Western",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1974",
  },
];

export default function Trending() {
  return (
    <section
      className="
      section-padding
      bg-[#111111]
    "
    >
      <div className="container-custom">
        {/* HEADING */}
        <div className="text-center mb-16">
          <p
            className="
            gold-text
            tracking-[4px]
            mb-4
          "
          >
            TRENDING FASHION
          </p>

          <h2
            className="
            heading-font
            text-4xl
            md:text-6xl
            font-bold
          "
          >
            Weekly Trending Outfits
          </h2>
        </div>

        {/* GRID */}
        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-8
        "
        >
          {trends.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="
              relative
              overflow-hidden
              rounded-3xl
              group
            "
            >
              {/* IMAGE */}
              <div className="h-[600px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                  w-full
                  h-full
                  object-cover
                  group-hover:scale-110
                  duration-700
                "
                />
              </div>

              {/* OVERLAY */}
              <div
                className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black
                via-black/30
                to-transparent
              "
              />

              {/* CONTENT */}
              <div
                className="
                absolute
                bottom-0
                left-0
                p-8
              "
              >
                <h3
                  className="
                  text-3xl
                  heading-font
                  mb-5
                "
                >
                  {item.title}
                </h3>

                <button
                  className="
                  gold-button
                  px-6
                  py-3
                  rounded-md
                  font-semibold
                "
                >
                  VIEW COLLECTION
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}