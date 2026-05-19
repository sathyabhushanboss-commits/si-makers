import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

import {
  Scissors,
  Crown,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: <Scissors size={38} />,
    title: "Premium Tailoring",
    description:
      "Precision stitching with luxury finishing crafted for modern gentlemen.",
  },
  {
    icon: <Crown size={38} />,
    title: "Luxury Fashion",
    description:
      "Elegant men's wear collections designed with timeless sophistication.",
  },
  {
    icon: <ShieldCheck size={38} />,
    title: "Trusted Quality",
    description:
      "3500+ premium products delivered with exceptional craftsmanship.",
  },
];

const marqueeItems = [
  "Luxury Tailoring",
  "Premium Fashion",
  "Wedding Collection",
  "Modern Gentlemen",
  "Custom Stitching",
  "Designer Wear",
  "Elite Style",
  "Royal Fashion",
];

export default function AboutPage() {
  return (
    <main className="bg-black text-white overflow-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative w-full">
        {/* BACKGROUND */}
        <div className="absolute inset-0 bg-black" />

        {/* GOLD GLOW */}
        <div className="absolute top-[-250px] left-[-150px] w-[650px] h-[650px] bg-[#D4AF37]/15 blur-[180px] rounded-full animate-pulse" />

        <div className="absolute bottom-[-300px] right-[-150px] w-[650px] h-[650px] bg-[#D4AF37]/10 blur-[180px] rounded-full animate-pulse" />

        {/* GRID EFFECT */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.03]
            [background-image:linear-gradient(#D4AF37_1px,transparent_1px),linear-gradient(to_right,#D4AF37_1px,transparent_1px)]
            [background-size:80px_80px]
          "
        />

        {/* CONTENT */}
        <div className="relative z-10 max-w-[1600px] mx-auto px-5 sm:px-8 md:px-12 lg:px-20">
          <div className="text-center flex flex-col items-center">

            <p className="text-[#D4AF37] tracking-[8px] uppercase text-sm mb-6">
              About SI Makers
            </p>

            <h1 className="font-bold leading-[1.02] text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
              Luxury Crafted
              <br />

              <span className="text-[#D4AF37]">
                For Modern Gentlemen
              </span>
            </h1>

            <p className="max-w-4xl mt-10 text-gray-300 leading-9 text-base sm:text-lg md:text-xl">
              SI Makers is a premium men&apos;s
              tailoring and luxury fashion
              brand specializing in custom
              wear, wedding outfits, formal
              collections, and timeless
              traditional styles crafted
              with precision and elegance.
            </p>

            {/* STATS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 w-full">
              {[
                {
                  number: "5+",
                  label: "Years Experience",
                },
                {
                  number: "3500+",
                  label: "Premium Products",
                },
                {
                  number: "100%",
                  label: "Custom Tailoring",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="
                    group
                    relative
                    overflow-hidden
                    border
                    border-[#D4AF37]/20
                    rounded-[30px]
                    bg-black/60
                    backdrop-blur-xl
                    p-10
                    transition-all
                    duration-700
                    hover:border-[#D4AF37]
                    hover:-translate-y-3
                    hover:shadow-[0_0_60px_rgba(212,175,55,0.2)]
                    text-center
                  "
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-[#D4AF37]/10 to-transparent" />

                  <div className="relative z-10">
                    <h3 className="text-[#D4AF37] text-5xl font-bold transition-all duration-500 group-hover:scale-110">
                      {item.number}
                    </h3>

                    <p className="text-gray-400 mt-4 text-lg">
                      {item.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="relative py-6 overflow-hidden bg-[#D4AF37]">
        <div className="flex min-w-[165%] whitespace-nowrap animate-marquee">
          {[...marqueeItems, ...marqueeItems].map(
            (item, index) => (
              <div
                key={index}
                className="
                  flex
                  items-center
                  gap-6
                  text-black
                  font-semibold
                  text-2xl
                  uppercase
                  tracking-[4px]
                  mx-14
                "
              >
                <span>{item}</span>

                <span className="text-black/40 text-3xl">
                  ✦
                </span>
              </div>
            )
          )}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="relative overflow-hidden">

        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#D4AF37]/5 blur-[140px]" />

        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 md:px-12 lg:px-20 relative z-10">

          <div className="flex flex-col items-center text-center pt-28 md:pt-32 lg:pt-40">

            <p className="text-[#D4AF37] tracking-[8px] uppercase text-sm mb-6">
              Our Story
            </p>

            <h2 className="font-bold leading-[1.05] text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              Tailoring Excellence
              <br />

              <span className="text-[#D4AF37]">
                With Premium Craftsmanship
              </span>
            </h2>

            <div className="max-w-5xl mt-12 space-y-8">

              <p className="text-gray-300 leading-9 text-lg hover:text-white transition duration-500">
                SI Makers represents luxury,
                craftsmanship, and modern
                tailoring designed exclusively
                for gentlemen who appreciate
                elegance and perfection.
              </p>

              <p className="text-gray-400 leading-9 text-lg hover:text-white transition duration-500">
                Every outfit is carefully
                crafted using premium fabrics,
                expert stitching techniques,
                and precision tailoring to
                ensure confidence, comfort,
                and sophistication.
              </p>

              <p className="text-gray-400 leading-9 text-lg hover:text-white transition duration-500">
                From formal suits and ethnic
                wear to wedding collections,
                SI Makers delivers fashion
                that reflects personality,
                luxury, and timeless style.
              </p>

            </div>
          </div>

          {/* FEATURE CARDS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-24 pb-0">
            {features.map((item, index) => (
              <div
                key={index}
                className="
                  group
                  relative
                  overflow-hidden
                  border
                  border-[#D4AF37]/10
                  rounded-[35px]
                  bg-black/60
                  backdrop-blur-xl
                  p-10
                  text-center
                  transition-all
                  duration-700
                  hover:border-[#D4AF37]
                  hover:-translate-y-4
                  hover:shadow-[0_0_60px_rgba(212,175,55,0.2)]
                "
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-[#D4AF37]/10 to-transparent" />

                <div className="relative z-10 flex flex-col items-center">

                  <div className="text-[#D4AF37] mb-6 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                    {item.icon}
                  </div>

                  <h3 className="text-3xl font-semibold mb-4 group-hover:text-[#D4AF37] transition duration-500">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 leading-8 text-lg group-hover:text-gray-200 transition duration-500">
                    {item.description}
                  </p>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FOOTER WITHOUT GAP */}
      <div className="-mt-2">
        <Footer />
      </div>
    </main>
  );
}