import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Kuesioner from "@/components/Kuesioner";

export const metadata = {
  title: "Cek Kelayakan Usaha FnB Gratis | Adi Pangersa",
  description: "Isi 5 langkah singkat, dapatkan skor kelayakan usaha FnB dan 3 temuan utama secara gratis.",
};

export default function Cek() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-2xl px-4 py-10">
        <h1 className="mb-6 text-3xl font-bold">Cek Kelayakan Usaha FnB</h1>
        <Kuesioner />
      </main>
      <Footer />
    </>
  );
}
