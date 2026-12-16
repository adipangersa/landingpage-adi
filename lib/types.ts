export const JENIS_USAHA = [
  ["kafe", "Kafe / kedai kopi"],
  ["warung", "Warung / restoran"],
  ["cloud", "Cloud kitchen"],
  ["frozen", "Frozen food"],
  ["minuman", "Minuman / es"],
  ["lainnya", "Lainnya"],
] as const;
export const KANAL = [
  ["offline", "Dine-in / take away"],
  ["gofood", "GoFood"],
  ["grabfood", "GrabFood"],
  ["shopeefood", "ShopeeFood"],
  ["sosmed", "Media sosial / WhatsApp"],
] as const;
export const MASALAH = [
  ["untung_tipis", "Untung tipis"],
  ["sepi", "Sepi pembeli"],
  ["hpp_tinggi", "HPP tinggi"],
  ["stok_terbuang", "Stok terbuang"],
  ["karyawan", "Karyawan tidak efisien"],
  ["belum_paham", "Belum paham angka usaha"],
] as const;

export type Input = {
  jenis: string;
  tahap: "berjalan" | "rencana";
  modal: number;
  omzet: number;
  harga: number;
  hpp: number;
  sewa: number;
  gaji: number;
  kanal: string[];
  masalah: string;
};

export type Temuan = { judul: string; penjelasan: string };

export type Hasil = {
  skor: number;
  label: "Sehat" | "Perlu Perbaikan" | "Berisiko";
  hppPct: number;
  sewaPct: number;
  gajiPct: number;
  laba: number;
  margin: number;
  balikModal: number | null; // bulan
  temuan: Temuan[];
  ringkasan: string;
  ajakan?: string; // kalimat ajakan konsultasi (dari AI)
  sumber?: "ai" | "kode";
};
