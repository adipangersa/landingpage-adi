import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Masalah, CaraKerja, Layanan, Tentang, Testimonials, Faq, CtaAkhir } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero /><Masalah /><CaraKerja /><Layanan /><Tentang /><Testimonials /><Faq /><CtaAkhir />
      </main>
      <Footer />
    </>
  );
}
