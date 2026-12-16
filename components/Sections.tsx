import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { IconCheck, IconChevron, IconGear, IconMegaphone, IconRocket } from "./Icons";
import { TESTIMONI } from "@/lib/testimoni";

export function Masalah() {
  const items = [
    ["01", "HPP tidak terkontrol", "Harga bahan naik, porsi tidak konsisten, dan stok terbuang. Tanpa disadari, modal tiap porsi terus membengkak."],
    ["02", "Margin habis di komisi ojol", "Pesanan ramai dari aplikasi, tetapi komisi sekitar 20% memakan untung jika harga jual tidak dihitung ulang."],
    ["03", "Sewa dan gaji tidak seimbang", "Biaya tetap terlalu besar dibanding omzet, sehingga ramai pun sulit menyisakan laba."],
  ];
  return (
    <section className="bg-soft py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="max-w-2xl text-3xl font-bold md:text-4xl">Ramai pembeli belum tentu untung</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map(([n, t, d]) => (
            <article key={n} className="card p-6">
              <span className="text-sm font-bold text-amberdk">{n}</span>
              <h3 className="mt-2 text-xl font-bold">{t}</h3>
              <p className="mt-2 text-muted">{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CaraKerja() {
  const steps = [
    ["Isi data usaha", "Jawab 5 langkah singkat tentang modal, omzet, harga, dan biaya."],
    ["Dapat skor & temuan", "Lihat skor kelayakan 0-100 dan 3 temuan utama usaha Anda."],
    ["Bahas solusi bersama", "Konsultasi gratis 30 menit via WhatsApp untuk membahas langkah berikutnya."],
  ];
  return (
    <section className="bg-navy py-16 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold md:text-4xl">Cara kerjanya</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber text-lg font-bold text-ink">{i + 1}</span>
              <h3 className="mt-4 text-xl font-bold">{t}</h3>
              <p className="mt-2 text-white/80">{d}</p>
            </li>
          ))}
        </ol>
        <Link href="/cek-kelayakan" className="btn btn-primary mt-10">Mulai cek sekarang</Link>
      </div>
    </section>
  );
}

export function Layanan() {
  const items = [
    [<IconMegaphone key="a" />, "Digital Marketing & Ads", ["Strategi konten", "Manajemen media sosial", "Optimasi Meta Ads"]],
    [<IconGear key="b" />, "Optimasi Operasional", ["SOP", "Efisiensi alur dapur ke kasir", "Penataan administrasi"]],
    [<IconRocket key="c" />, "Scale-Up & Branding", ["Positioning brand", "Pengembangan produk", "Panduan ekspansi"]],
  ] as const;
  return (
    <section id="layanan" className="scroll-mt-16 bg-soft2 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold md:text-4xl">Layanan Konsultasi</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map(([icon, t, list]) => (
            <article key={t} className="card p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-peach text-amberdk">{icon}</div>
              <h3 className="mt-4 text-xl font-bold">{t}</h3>
              <ul className="mt-3 space-y-2 text-muted">
                {list.map((x) => (<li key={x} className="flex items-start gap-2"><span className="mt-0.5 text-amberdk"><IconCheck /></span>{x}</li>))}
              </ul>
            </article>
          ))}
        </div>
        <Link href="/cek-kelayakan" className="btn btn-primary mt-10">Mulai dengan cek kelayakan gratis</Link>
      </div>
    </section>
  );
}

export function Tentang() {
  const ada = fs.existsSync(path.join(process.cwd(), "public/images/adi.jpg"));
  const poin = [
    "Meta Digital Marketing Associate (tersertifikasi)",
    "Lulusan Bootcamp Full Stack Digital Marketing, BelajarLagi",
    "Pengalaman bisnis: Pisang Lumpur (sejak 2017), Burgerun, HaiyuMie",
  ];
  return (
    <section id="tentang" className="scroll-mt-16 py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl bg-soft2">
          {ada ? (
            <Image src="/images/adi.jpg" alt="Adi Pangersa, praktisi bisnis FnB untuk UMKM" fill sizes="(min-width:768px) 384px, 90vw" className="object-cover object-top" />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted2">Foto belum diunggah. Taruh file adi.jpg di public/images/</div>
          )}
        </div>
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">Bukan sekadar teori, saya adalah praktisi</h2>
          <p className="mt-4 text-muted">Berlatar belakang S1 Ilmu Administrasi Bisnis, saya memadukan struktur bisnis yang rapi dengan strategi pemasaran modern. Sejak 2017 saya terjun langsung membangun dan menjalankan bisnis F&amp;B.</p>
          <ul className="mt-6 space-y-3">
            {poin.map((x) => (<li key={x} className="flex items-start gap-3"><span className="mt-0.5 text-amberdk"><IconCheck /></span><span className="font-medium">{x}</span></li>))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  if (TESTIMONI.length === 0) return null;
  return (
    <section className="bg-soft py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold md:text-4xl">Kata mereka</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TESTIMONI.map((t) => (
            <figure key={t.nama} className="card p-6">
              <blockquote className="text-muted">“{t.teks}”</blockquote>
              <figcaption className="mt-4 font-bold">{t.nama}<span className="block text-sm font-normal text-muted2">{t.usaha}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const items = [
    ["Apakah cek kelayakan ini gratis?", "Ya, gratis. Anda mendapat skor, angka kunci, dan 3 temuan utama tanpa biaya. Konsultasi 30 menit pertama juga gratis."],
    ["Seberapa akurat hasilnya?", "Hasil adalah estimasi awal dari data yang Anda isi. Semakin jujur dan rinci datanya, semakin berguna hasilnya. Ini bukan jaminan hasil usaha."],
    ["Bisa untuk yang belum buka usaha?", "Bisa. Pilih tahap \"baru rencana\" dan isi dengan perkiraan Anda. Hasilnya membantu menguji apakah rencana layak sebelum modal keluar."],
    ["Apakah data saya aman?", "Data hanya dipakai untuk analisis dan menghubungi Anda terkait konsultasi. Tidak dijual atau dibagikan ke pihak lain. Lihat Kebijakan Privasi untuk detailnya."],
  ];
  return (
    <section id="faq" className="scroll-mt-16 bg-soft py-16">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-3xl font-bold md:text-4xl">Pertanyaan yang sering diajukan</h2>
        <div className="mt-8 space-y-3">
          {items.map(([q, a]) => (
            <details key={q} className="card group p-0">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                {q}<span className="transition-transform group-open:rotate-180"><IconChevron /></span>
              </summary>
              <p className="px-5 pb-5 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaAkhir() {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-4xl rounded-2xl bg-navy px-6 py-14 text-center text-white shadow-[0_4px_20px_rgba(27,37,64,.2)]">
        <h2 className="text-3xl font-bold md:text-4xl">Jangan tunggu rugi dulu untuk tahu usaha Anda bocor di mana</h2>
        <Link href="/cek-kelayakan" className="btn btn-primary mt-8">Cek kelayakan usaha gratis</Link>
      </div>
    </section>
  );
}
