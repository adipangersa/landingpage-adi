import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = { title: "Kebijakan Privasi | Adi Pangersa" };

export default function Privasi() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-3xl font-bold">Kebijakan Privasi</h1>
        <div className="mt-6 space-y-4 text-muted">
          <p>Halaman ini menjelaskan bagaimana data Anda dipakai saat menggunakan alat Cek Kelayakan Usaha FnB.</p>
          <h2 className="text-xl font-bold text-navy">Data yang kami kumpulkan</h2>
          <p>Nama, nomor WhatsApp, dan data usaha yang Anda isi (jenis usaha, modal, omzet, biaya). Kami juga mencatat parameter iklan (UTM) serta data penggunaan situs melalui Meta Pixel dan, bila aktif, Google Analytics.</p>
          <h2 className="text-xl font-bold text-navy">Tujuan penggunaan</h2>
          <p>Menghitung skor kelayakan, menampilkan laporan, dan menghubungi Anda terkait konsultasi. Angka usaha Anda diproses oleh layanan AI untuk menyusun temuan, tanpa menyertakan nama atau nomor WhatsApp Anda.</p>
          <h2 className="text-xl font-bold text-navy">Berbagi data</h2>
          <p>Data tidak dijual. Data hanya diteruskan ke penyedia layanan yang diperlukan (penyimpanan Google Sheets, Meta untuk pengukuran iklan, penyedia AI).</p>
          <h2 className="text-xl font-bold text-navy">Hak Anda</h2>
          <p>Anda dapat meminta data Anda dihapus atau diperbaiki dengan menghubungi kami lewat WhatsApp atau email yang tertera di footer.</p>
          <p className="text-sm">Terakhir diperbarui: Desember 2026.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
