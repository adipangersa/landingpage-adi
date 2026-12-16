"use client";
import { useMemo, useState } from "react";
import { hitung } from "@/lib/skor";
import { JENIS_USAHA, KANAL, MASALAH, type Hasil, type Input } from "@/lib/types";
import { angka, ribuan, rupiah } from "@/lib/format";
import Hasilnya from "./HasilCek";

type F = { jenis: string; tahap: string; modal: string; omzet: string; harga: string; hpp: string; sewa: string; gaji: string; kanal: string[]; masalah: string };
const awal: F = { jenis: "", tahap: "", modal: "", omzet: "", harga: "", hpp: "", sewa: "", gaji: "", kanal: [], masalah: "" };
const JUDUL = ["Jenis usaha", "Modal dan omzet", "Harga dan biaya", "Gaji dan kanal penjualan", "Masalah terbesar"];

function Rupiah({ id, label, value, onChange, hint }: { id: string; label: string; value: string; onChange: (v: string) => void; hint?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">{label}</label>
      <div className="flex min-h-[48px] items-center rounded-xl border border-line bg-white focus-within:ring-2 focus-within:ring-amber">
        <span className="pl-4 text-muted2">Rp</span>
        <input id={id} inputMode="numeric" autoComplete="off" value={ribuan(value)} onChange={(e) => onChange(String(angka(e.target.value) || ""))} className="min-h-[48px] w-full rounded-xl bg-transparent px-3 outline-none" />
      </div>
      <p className="mt-1 text-sm text-muted2" aria-live="polite">{hint ?? (angka(value) ? rupiah(angka(value)) : "Isi dalam rupiah")}</p>
    </div>
  );
}

function Pilihan({ nama, opsi, value, onPick, multi }: { nama: string; opsi: readonly (readonly [string, string])[]; value: string | string[]; onPick: (v: string) => void; multi?: boolean }) {
  const on = (k: string) => (Array.isArray(value) ? value.includes(k) : value === k);
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {opsi.map(([k, l]) => (
        <label key={k} className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-2 font-medium ${on(k) ? "border-navy bg-soft2" : "border-line bg-white"} focus-within:ring-2 focus-within:ring-amber`}>
          <input type={multi ? "checkbox" : "radio"} name={nama} checked={on(k)} onChange={() => onPick(k)} className="h-5 w-5 accent-[#1B2540]" />
          {l}
        </label>
      ))}
    </div>
  );
}

export default function Kuesioner() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState<F>(awal);
  const [err, setErr] = useState("");
  const [hasil, setHasil] = useState<{ h: Hasil; i: Input } | null>(null);
  const [loading, setLoading] = useState(false);
  const set = <K extends keyof F>(k: K, v: F[K]) => { setF((p) => ({ ...p, [k]: v })); setErr(""); };
  const toggleKanal = (k: string) => set("kanal", f.kanal.includes(k) ? f.kanal.filter((x) => x !== k) : [...f.kanal, k]);

  const cek = useMemo(() => [
    () => (!f.jenis ? "Pilih jenis usaha." : !f.tahap ? "Pilih tahap usaha." : ""),
    () => (!angka(f.omzet) ? "Isi omzet per bulan." : f.tahap === "berjalan" && !angka(f.modal) ? "Isi modal awal." : ""),
    () => (!angka(f.harga) ? "Isi harga jual per porsi." : !angka(f.hpp) ? "Isi HPP per porsi." : angka(f.hpp) > angka(f.harga) ? "HPP tidak boleh lebih besar dari harga jual." : f.sewa === "" ? "Isi biaya sewa (isi 0 bila tidak ada)." : ""),
    () => (f.gaji === "" ? "Isi total gaji (isi 0 bila tidak ada)." : f.kanal.length === 0 ? "Pilih minimal satu kanal penjualan." : ""),
    () => (!f.masalah ? "Pilih masalah terbesar." : ""),
  ], [f]);

  async function lanjut() {
    if (loading) return;
    const e = cek[step]();
    if (e) return setErr(e);
    if (step < 4) { setStep(step + 1); window.scrollTo({ top: 0 }); return; }
    const i: Input = { jenis: f.jenis, tahap: f.tahap as Input["tahap"], modal: angka(f.modal), omzet: angka(f.omzet), harga: angka(f.harga), hpp: angka(f.hpp), sewa: angka(f.sewa), gaji: angka(f.gaji), kanal: f.kanal, masalah: f.masalah };
    setLoading(true);
    let h: Hasil;
    try {
      const r = await fetch("/api/analisis", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(i) });
      if (r.status === 400) { setErr((await r.json()).error || "Data tidak valid."); setLoading(false); return; }
      if (!r.ok) throw new Error("gagal");
      h = await r.json();
    } catch {
      h = { ...hitung(i), sumber: "kode" }; // server tidak terjangkau: pakai hitungan di browser
    }
    setLoading(false);
    setHasil({ h, i });
    window.scrollTo({ top: 0 });
  }

  if (hasil) return <Hasilnya hasil={hasil.h} input={hasil.i} onUlang={() => { setHasil(null); setF(awal); setStep(0); }} />;

  return (
    <div className="card p-5 md:p-8">
      <div className="mb-6">
        <div className="mb-2 flex justify-between text-sm font-semibold text-muted"><span>Langkah {step + 1} dari 5</span><span>{JUDUL[step]}</span></div>
        <div className="h-2 rounded-full bg-soft2" role="progressbar" aria-valuemin={1} aria-valuemax={5} aria-valuenow={step + 1} aria-label="Kemajuan kuesioner">
          <div className="h-2 rounded-full bg-amber transition-all" style={{ width: `${((step + 1) / 5) * 100}%` }} />
        </div>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); lanjut(); }} noValidate className="space-y-6">
        {step === 0 && (<>
          <fieldset><legend className="mb-2 font-semibold">Jenis usaha Anda</legend><Pilihan nama="jenis" opsi={JENIS_USAHA} value={f.jenis} onPick={(v) => set("jenis", v)} /></fieldset>
          <fieldset><legend className="mb-2 font-semibold">Tahap usaha</legend><Pilihan nama="tahap" opsi={[["berjalan", "Sudah berjalan"], ["rencana", "Baru rencana"]]} value={f.tahap} onPick={(v) => set("tahap", v)} /></fieldset>
        </>)}
        {step === 1 && (<>
          <Rupiah id="modal" label={f.tahap === "rencana" ? "Modal awal (rencana)" : "Modal awal"} value={f.modal} onChange={(v) => set("modal", v)} />
          <Rupiah id="omzet" label={f.tahap === "rencana" ? "Perkiraan omzet per bulan" : "Omzet per bulan"} value={f.omzet} onChange={(v) => set("omzet", v)} />
        </>)}
        {step === 2 && (<>
          <Rupiah id="harga" label="Harga jual rata-rata per porsi" value={f.harga} onChange={(v) => set("harga", v)} />
          <Rupiah id="hpp" label="HPP (modal bahan) per porsi" value={f.hpp} onChange={(v) => set("hpp", v)} hint={angka(f.hpp) && angka(f.harga) ? `${rupiah(angka(f.hpp))} (${((angka(f.hpp) / angka(f.harga)) * 100).toFixed(1).replace(".", ",")}% dari harga jual)` : undefined} />
          <Rupiah id="sewa" label="Biaya sewa per bulan" value={f.sewa} onChange={(v) => set("sewa", v === "" ? "0" : v)} />
        </>)}
        {step === 3 && (<>
          <Rupiah id="gaji" label="Total gaji karyawan per bulan" value={f.gaji} onChange={(v) => set("gaji", v === "" ? "0" : v)} />
          <fieldset><legend className="mb-2 font-semibold">Kanal penjualan (boleh lebih dari satu)</legend><Pilihan multi nama="kanal" opsi={KANAL} value={f.kanal} onPick={toggleKanal} /></fieldset>
        </>)}
        {step === 4 && (
          <fieldset><legend className="mb-2 font-semibold">Apa masalah terbesar usaha Anda saat ini?</legend><Pilihan nama="masalah" opsi={MASALAH} value={f.masalah} onPick={(v) => set("masalah", v)} /></fieldset>
        )}

        {err && <p role="alert" className="rounded-xl bg-peach px-4 py-3 font-medium text-amberdk">{err}</p>}

        <div className="flex gap-3">
          {step > 0 && <button type="button" onClick={() => { setStep(step - 1); setErr(""); }} className="btn btn-outline">Kembali</button>}
          <button type="submit" disabled={loading} className="btn btn-primary flex-1 disabled:opacity-70">{loading ? "Menganalisis usaha Anda..." : step === 4 ? "Lihat hasil" : "Lanjut"}</button>
        </div>
      </form>
    </div>
  );
}
