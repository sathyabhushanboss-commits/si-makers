import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Highlights from "@/components/highlights/Highlights";
import Collections from "@/components/collections/Collections";
import Trending from "@/components/trending/Trending";
import Reviews from "@/components/reviews/Reviews";
import LeadForm from "@/components/forms/LeadForm";
import Footer from "@/components/footer/Footer";
import WhatsAppButton from "@/components/whatsappbutton/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Highlights />
      <Collections />
      <Trending />
      <Reviews />
      <LeadForm />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}