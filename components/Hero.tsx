import Link from "next/link";
import { waLink } from "@/lib/config";
import ScoreRing from "./ScoreRing";

const angka = [
  ["HPP dari harga jual", "41%"],
  ["Estimasi laba bersih / bulan", "Rp 4,2 jt"],
  ["Estimasi balik modal", "29 bulan"],
];

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
      <div>
        <p className="mb-4 text-sm font-semibold tracking-widest text-amberdk">PRAKTISI FNB UNTUK UMKM</p>
        <h1 className="text-4xl font-bold leading-tight text-navy md:text-5xl">Usaha FnB Anda layak jalan, atau perlu dibenahi dulu?</h1>
        <p className="mt-5 text-lg text-muted">Isi 5 langkah singkat, dapatkan skor kelayakan usaha dan 3 temuan utama. Gratis, tanpa ribet.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/cek-kelayakan" className="btn btn-primary">Cek kelayakan usaha gratis</Link>
          <a href={waLink("Halo Kak Adi, saya ingin bertanya soal usaha FnB saya.")} className="btn btn-outline">Chat via WhatsApp</a>
        </div>
      </div>
      <div className="card mx-auto w-full max-w-md p-6">
        <p className="text-sm font-semibold text-muted2">Contoh tampilan hasil</p>
        <div className="mt-4 flex items-center gap-5">
          <ScoreRing score={62} />
          <div>
            <p className="text-xl font-bold text-amberdk">Perlu Perbaikan</p>
            <p className="mt-1 text-sm text-muted">Usaha jalan, tetapi ada kebocoran yang menggerus untung.</p>
          </div>
        </div>
        <dl className="mt-5 divide-y divide-line border-t border-line">
          {angka.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between py-3 text-sm">
              <dt className="text-muted">{k}</dt><dd className="font-bold text-navy">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
