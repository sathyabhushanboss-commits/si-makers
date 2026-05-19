import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import LeadForm from "@/components/forms/LeadForm";

export default function ContactPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />

      <section className="section-padding text-center">
        <p className="gold-text tracking-[4px] mb-4">
          CONTACT US
        </p>

        <h1
          className="
          heading-font
          text-5xl
          md:text-7xl
          mb-8
        "
        >
          Book Your Luxury Consultation
        </h1>
      </section>

      <LeadForm />

      <Footer />
    </main>
  );
}