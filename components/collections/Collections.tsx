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
      section-padding
      bg-black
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
            PREMIUM COLLECTIONS
          </p>

          <h2
            className="
            heading-font
            text-4xl
            md:text-5xl
            font-bold
          "
          >
            Crafted For Elite Gentlemen
          </h2>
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
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="
              group
              relative
              overflow-hidden
              rounded-2xl
              border
              border-[#D4AF37]/20
              hover:border-[#D4AF37]
              duration-300
            "
            >
              {/* IMAGE */}
              <div className="h-[500px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                  w-full
                  h-full
                  object-cover
                  group-hover:scale-110
                  duration-500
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
                via-black/20
                to-transparent
              "
              />

              {/* CONTENT */}
              <div
                className="
                absolute
                bottom-0
                left-0
                p-6
                w-full
              "
              >
                <h3
                  className="
                  text-2xl
                  heading-font
                  mb-4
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
                  EXPLORE
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}