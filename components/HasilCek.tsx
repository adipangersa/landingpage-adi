"use client";
import { useState } from "react";
import ScoreRing, { scoreColor } from "./ScoreRing";
import { JENIS_USAHA, type Hasil, type Input } from "@/lib/types";
import { normalisasiWa, rupiah, rupiahSingkat } from "@/lib/format";
import { waLink } from "@/lib/config";

export default function HasilCek({ hasil: h, input, onUlang }: { hasil: Hasil; input: Input; onUlang: () => void }) {
  const [nama, setNama] = useState("");
  const [wa, setWa] = useState("");
  const [setuju, setSetuju] = useState(false);
  const [err, setErr] = useState("");
  const [buka, setBuka] = useState(false);
  const jenisLabel = JENIS_USAHA.find((j) => j[0] === input.jenis)?.[1] ?? input.jenis;
  const warna = scoreColor(h.skor);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (nama.trim().length < 2) return setErr("Isi nama Anda.");
    if (!normalisasiWa(wa)) return setErr("Nomor WhatsApp tidak valid. Contoh: 081234567890");
    if (!setuju) return setErr("Centang persetujuan untuk melanjutkan.");
    setBuka(true);
  }

  const pesan = `Halo Kak Adi, saya ${nama.trim()}. Usaha saya: ${jenisLabel}. Hasil cek kelayakan: skor ${h.skor} (${h.label}). Saya ingin konsultasi gratis 30 menit.`;
  const omzet = input.omzet;
  const hppRp = omzet * (h.hppPct / 100);
  const batang = [
    ["HPP (bahan)", hppRp, "#1B2540"],
    ["Sewa", input.sewa, "#5B6478"],
    ["Gaji", input.gaji, "#CC7A2B"],
    [h.laba >= 0 ? "Laba bersih" : "Rugi", h.laba, h.laba >= 0 ? "#2F7D4F" : "#C2410C"],
  ] as const;

  return (
    <div className="space-y-6">
      <section className="card p-6 md:p-8" aria-labelledby="judul-hasil">
        <h2 id="judul-hasil" className="sr-only">Hasil cek kelayakan</h2>
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          <ScoreRing score={h.skor} size={160} />
          <div>
            <p className="text-2xl font-bold" style={{ color: warna === "#CC7A2B" ? "#A8580F" : warna }}>{h.label}</p>
            <p className="mt-2 text-lg text-muted">{h.ringkasan}</p>
          </div>
        </div>
        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            ["HPP dari harga jual", `${h.hppPct.toFixed(1).replace(".", ",")}%`],
            ["Estimasi laba bersih / bulan", rupiahSingkat(h.laba)],
            ["Estimasi balik modal", h.balikModal === null ? "Belum balik" : `${Math.ceil(h.balikModal)} bulan`],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-soft p-4"><dt className="text-sm text-muted">{k}</dt><dd className="mt-1 text-2xl font-bold">{v}</dd></div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="temuan">
        <h2 id="temuan" className="mb-3 text-xl font-bold">3 temuan utama</h2>
        <ol className="space-y-3">
          {h.temuan.map((t, i) => (
            <li key={t.judul} className="card flex gap-4 p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-peach font-bold text-amberdk">{i + 1}</span>
              <div><h3 className="font-bold">{t.judul}</h3><p className="mt-1 text-muted">{t.penjelasan}</p></div>
            </li>
          ))}
        </ol>
      </section>

      {!buka ? (
        <section className="rounded-2xl bg-navy p-6 text-white md:p-8" aria-labelledby="kunci">
          <h2 id="kunci" className="text-2xl font-bold">Buka laporan lengkap dan lihat cara menaikkan skor Anda</h2>
          <p className="mt-2 text-white/80">Isi nama dan nomor WhatsApp untuk membuka laporan.</p>
          <form onSubmit={submit} noValidate className="mt-5 space-y-4">
            <div>
              <label htmlFor="nama" className="mb-1.5 block font-semibold">Nama</label>
              <input id="nama" value={nama} onChange={(e) => { setNama(e.target.value); setErr(""); }} autoComplete="name" className="min-h-[48px] w-full rounded-xl px-4 text-ink" />
            </div>
            <div>
              <label htmlFor="wa" className="mb-1.5 block font-semibold">Nomor WhatsApp</label>
              <input id="wa" type="tel" inputMode="tel" value={wa} onChange={(e) => { setWa(e.target.value); setErr(""); }} autoComplete="tel" placeholder="081234567890" className="min-h-[48px] w-full rounded-xl px-4 text-ink" />
            </div>
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" checked={setuju} onChange={(e) => { setSetuju(e.target.checked); setErr(""); }} className="mt-0.5 h-5 w-5 shrink-0 accent-[#CC7A2B]" />
              <span>Saya setuju data saya dipakai untuk analisis dan dihubungi terkait konsultasi, sesuai <a href="/kebijakan-privasi" target="_blank" className="underline">Kebijakan Privasi</a>.</span>
            </label>
            {err && <p role="alert" className="rounded-xl bg-peach px-4 py-3 font-medium text-amberdk">{err}</p>}
            <button type="submit" className="btn btn-primary w-full">Buka laporan lengkap</button>
          </form>
        </section>
      ) : (
        <section className="space-y-6" aria-labelledby="lengkap">
          <div className="card p-6">
            <h2 id="lengkap" className="text-xl font-bold">Ke mana omzet Anda pergi</h2>
            <p className="text-sm text-muted2">Dari omzet {rupiah(omzet)} per bulan</p>
            <ul className="mt-5 space-y-4">
              {batang.map(([l, v, c]) => (
                <li key={l}>
                  <div className="mb-1 flex justify-between text-sm font-semibold"><span>{l}</span><span>{rupiahSingkat(v)} ({Math.abs((v / omzet) * 100).toFixed(1).replace(".", ",")}%)</span></div>
                  <div className="h-4 rounded-full bg-soft2"><div className="h-4 rounded-full" style={{ width: `${Math.min(100, Math.max(0, (v / omzet) * 100))}%`, background: c }} /></div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-navy p-6 text-white md:p-8">
            <h2 className="text-2xl font-bold">Terima kasih, {nama.trim()}</h2>
            <p className="mt-3 text-white/85">{h.ajakan ?? "Angka di atas menunjukkan di mana masalahnya. Langkah perbaikan yang tepat bergantung pada kondisi usaha Anda, dan itu yang kita bahas bersama di sesi konsultasi gratis 30 menit."}</p>
            <a href={waLink(pesan)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full sm:w-auto">Konsultasi gratis 30 menit via WhatsApp</a>
          </div>
        </section>
      )}

      <p className="text-sm text-muted2">Hasil ini adalah estimasi awal berdasarkan data yang Anda isi, bukan jaminan hasil usaha.</p>
      <button type="button" onClick={onUlang} className="btn btn-outline">Ulangi dengan data lain</button>
    </div>
  );
}
