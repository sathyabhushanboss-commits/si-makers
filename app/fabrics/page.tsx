"use client";

import Image from "next/image";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

const accessories = [
  {
    title: "TIES",
    category: "Luxury Formal",
    image: "/images/accessories/tie.jpg",
  },
  {
    title: "SHOES",
    category: "Premium Leather",
    image: "/images/accessories/shoes.jpg",
  },
  {
    title: "BELTS",
    category: "Designer Collection",
    image: "/images/accessories/belt.jpg",
  },
  {
    title: "PETTA",
    category: "Wedding Royal",
    image: "/images/accessories/petta.jpg",
  },
  {
    title: "BOW TIES",
    category: "Classic Style",
    image: "/images/accessories/bow.jpg",
  },
  {
    title: "POCKET SQUARES",
    category: "Elite Fashion",
    image: "/images/accessories/pocket.jpg",
  },
  {
    title: "WATCHES",
    category: "Luxury Timepieces",
    image: "/images/accessories/watch.jpg",
  },
  {
    title: "WALLETS",
    category: "Premium Leather",
    image: "/images/accessories/wallet.jpg",
  },
  {
    title: "SUNGLASSES",
    category: "Modern Gentleman",
    image: "/images/accessories/glass.jpg",
  },
  {
    title: "CUFFLINKS",
    category: "Royal Collection",
    image: "/images/accessories/cuff.jpg",
  },
  {
    title: "BAGS",
    category: "Luxury Essentials",
    image: "/images/accessories/bag.jpg",
  },
  {
    title: "BROOCHES",
    category: "Wedding Style",
    image: "/images/accessories/brooch.jpg",
  },
  {
    title: "HANDKERCHIEFS",
    category: "Classic Collection",
    image: "/images/accessories/hand.jpg",
  },
  {
    title: "PERFUMES",
    category: "Luxury Fragrance",
    image: "/images/accessories/perfume.jpg",
  },
  {
    title: "BLAZERS",
    category: "Premium Fashion",
    image: "/images/accessories/blazer.jpg",
  },
  {
    title: "TURBANS",
    category: "Royal Wedding",
    image: "/images/accessories/turban.jpg",
  },
];

export default function AccessoriesPage() {
  return (
    <main className="bg-black text-white overflow-hidden min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="relative py-28 overflow-hidden">

        {/* GOLD GLOW */}
        <div className="absolute top-[-250px] left-[-150px] w-[700px] h-[700px] bg-[#D4AF37]/15 blur-[180px] rounded-full" />

        <div className="absolute bottom-[-250px] right-[-150px] w-[700px] h-[700px] bg-[#D4AF37]/10 blur-[180px] rounded-full" />

        {/* GRID BACKGROUND */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.03]
            [background-image:linear-gradient(#D4AF37_1px,transparent_1px),linear-gradient(to_right,#D4AF37_1px,transparent_1px)]
            [background-size:80px_80px]
          "
        />

        <div className="relative z-10 max-w-[1700px] mx-auto px-5 sm:px-8 md:px-12 lg:px-20">

          {/* TITLE */}
          <div className="text-center">

            <p className="text-[#D4AF37] tracking-[8px] uppercase text-sm mb-5">
              PREMIUM ACCESSORIES
            </p>

            <h1
              className="
                text-5xl
                sm:text-6xl
                md:text-7xl
                lg:text-8xl
                font-black
                leading-[1]
              "
            >
              Luxury Accessories
              <br />

              <span className="text-[#D4AF37]">
                Collection
              </span>
            </h1>

            <p
              className="
                max-w-4xl
                mx-auto
                mt-10
                text-gray-300
                text-lg
                leading-9
              "
            >
              Explore premium fashion accessories crafted for
              modern gentlemen featuring ties, belts, shoes,
              watches, perfumes, pocket squares, turbans,
              wallets, and luxury essentials.
            </p>

          </div>

          {/* ECOMMERCE GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-24 pb-28">

            {accessories.map((item, index) => (
              <div
                key={index}
                className="
                  group
                  relative
                  rounded-[32px]
                  overflow-hidden
                  border
                  border-[#D4AF37]/20
                  bg-[#0a0a0a]
                  transition-all
                  duration-700
                  hover:border-[#D4AF37]
                  hover:-translate-y-4
                  hover:shadow-[0_0_70px_rgba(212,175,55,0.2)]
                "
              >

                {/* GOLD FRAME */}
                <div className="absolute inset-0 rounded-[32px] border border-[#D4AF37]/10 pointer-events-none" />

                {/* IMAGE SECTION */}
                <div className="relative h-[340px] overflow-hidden">

                  {/* IMAGE */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="
                      object-cover
                      transition-all
                      duration-700
                      group-hover:scale-110
                    "
                  />

                  {/* DARK OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  {/* GOLD SHINE */}
                  <div
                    className="
                      absolute
                      top-0
                      left-[-120%]
                      w-[80%]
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

                  {/* CATEGORY */}
                  <div className="absolute top-5 left-5">
                    <span
                      className="
                        bg-black/70
                        border
                        border-[#D4AF37]/30
                        text-[#D4AF37]
                        text-xs
                        tracking-[3px]
                        uppercase
                        px-4
                        py-2
                        rounded-full
                        backdrop-blur-md
                      "
                    >
                      {item.category}
                    </span>
                  </div>

                </div>

                {/* CONTENT */}
                <div className="relative p-7">

                  {/* GOLD LINE */}
                  <div className="w-12 h-[2px] bg-[#D4AF37] mb-5 transition-all duration-500 group-hover:w-24" />

                  <h3
                    className="
                      text-2xl
                      font-bold
                      tracking-[2px]
                      group-hover:text-[#D4AF37]
                      transition-all
                      duration-500
                    "
                  >
                    {item.title}
                  </h3>

                  <p className="text-gray-400 mt-4 leading-7 text-sm">
                    Premium luxury accessories crafted with
                    timeless elegance and modern sophistication.
                  </p>

                  {/* BUTTON */}
                  <button
                    className="
                      mt-7
                      w-full
                      border
                      border-[#D4AF37]/30
                      text-[#D4AF37]
                      py-3
                      rounded-full
                      font-medium
                      tracking-[3px]
                      text-sm
                      uppercase
                      transition-all
                      duration-500
                      hover:bg-[#D4AF37]
                      hover:text-black
                    "
                  >
                    View Collection
                  </button>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      <Footer />
    </main>
  );
}