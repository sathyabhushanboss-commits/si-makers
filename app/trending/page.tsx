import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

export default function TrendingPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />

      <section className="section-padding text-center">
        <p className="gold-text tracking-[4px] mb-4">
          TRENDING FASHION
        </p>

        <h1
          className="
          heading-font
          text-5xl
          md:text-7xl
          mb-8
        "
        >
          Weekly Trending Outfits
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
          Discover the latest premium menswear
          trends and luxury fashion collections.
        </p>
      </section>

      <Footer />
    </main>
  );
}