import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

export default function StitchingPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />

      <section className="section-padding text-center">
        <p className="gold-text tracking-[4px] mb-4">
          CUSTOM STITCHING
        </p>

        <h1
          className="
          heading-font
          text-5xl
          md:text-7xl
          mb-8
        "
        >
          Premium Tailoring Experience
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
          Real in-house stitching crafted with
          luxury precision and elite finishing.
        </p>
      </section>

      <Footer />
    </main>
  );
}