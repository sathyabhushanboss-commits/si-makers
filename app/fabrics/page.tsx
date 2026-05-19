import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

export default function FabricsPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />

      <section className="section-padding text-center">
        <p className="gold-text tracking-[4px] mb-4">
          PREMIUM FABRICS
        </p>

        <h1
          className="
          heading-font
          text-5xl
          md:text-7xl
          mb-8
        "
        >
          Exclusive Fabric Collections
        </h1>

        <p
          className="
          max-w-4xl
          mx-auto
          text-gray-300
          leading-9
          text-lg
        "
        >
          Luxury imported fabrics designed for
          premium fashion experiences.
        </p>
      </section>

      <Footer />
    </main>
  );
}