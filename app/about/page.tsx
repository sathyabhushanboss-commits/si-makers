import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

export default function AboutPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />

      <section className="section-padding text-center">
        <p className="gold-text tracking-[4px] mb-4">
          ABOUT SI MAKERS
        </p>

        <h1
          className="
          heading-font
          text-5xl
          md:text-7xl
          mb-8
        "
        >
          Luxury Crafted For Men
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
          SI MAKERS delivers premium men's wear
          with elegance, luxury tailoring and
          exclusive fabrics for elite gentlemen.
        </p>
      </section>

      <Footer />
    </main>
  );
}