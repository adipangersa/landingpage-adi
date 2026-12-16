import type { Hasil, Input, Temuan } from "./types";
import { rupiahSingkat } from "./format";

const OJOL = ["gofood", "grabfood", "shopeefood"];
const f1 = (n: number) => n.toFixed(1).replace(".", ",");

type Isu = { bobot: number; temuan: Temuan };

export function hitung(i: Input): Hasil {
  const hppPct = (i.hpp / i.harga) * 100;
  const sewaPct = (i.sewa / i.omzet) * 100;
  const gajiPct = (i.gaji / i.omzet) * 100;
  const laba = i.omzet * (1 - hppPct / 100) - i.sewa - i.gaji;
  const margin = (laba / i.omzet) * 100;
  const balikModal = laba > 0 ? i.modal / laba : null;
  const adaOjol = i.kanal.some((k) => OJOL.includes(k));

  let skor = 100;
  const isu: Isu[] = [];
  const kurang = (n: number, t?: Temuan) => { skor -= n; if (t) isu.push({ bobot: n, temuan: t }); };

  if (hppPct > 45) kurang(30, { judul: "HPP sangat tinggi", penjelasan: `HPP Anda ${f1(hppPct)}% dari harga jual, jauh di atas batas wajar sekitar 35%. Hampir separuh uang penjualan habis hanya untuk bahan.` });
  else if (hppPct > 35) kurang(18, { judul: "HPP di atas batas wajar", penjelasan: `HPP Anda ${f1(hppPct)}% dari harga jual, di atas patokan sekitar 35%. Ruang untung per porsi jadi sempit.` });
  else if (hppPct > 30) kurang(8, { judul: "HPP mendekati batas", penjelasan: `HPP ${f1(hppPct)}% masih aman, tetapi mulai dekat dengan batas wajar. Kenaikan harga bahan sedikit saja bisa menggerus untung.` });

  if (sewaPct > 20) kurang(15, { judul: "Beban sewa terlalu berat", penjelasan: `Sewa menghabiskan ${f1(sewaPct)}% omzet, padahal idealnya di bawah sekitar 12%. Lokasi atau omzet belum menopang biaya ini.` });
  else if (sewaPct > 12) kurang(8, { judul: "Sewa cukup membebani", penjelasan: `Sewa ${f1(sewaPct)}% dari omzet, sedikit di atas patokan 12%.` });

  if (gajiPct > 30) kurang(15, { judul: "Biaya gaji terlalu besar", penjelasan: `Gaji karyawan ${f1(gajiPct)}% dari omzet, jauh di atas patokan sekitar 22%. Produktivitas tim perlu dicek.` });
  else if (gajiPct > 22) kurang(7, { judul: "Gaji di atas patokan", penjelasan: `Gaji ${f1(gajiPct)}% dari omzet, sedikit di atas patokan 22%.` });

  if (margin < 0) kurang(20, { judul: "Usaha merugi tiap bulan", penjelasan: `Dengan angka ini usaha merugi sekitar ${rupiahSingkat(-laba)} per bulan. Kebocoran perlu ditemukan sebelum modal terkikis.` });
  else if (margin < 10) kurang(10, { judul: "Margin bersih sangat tipis", penjelasan: `Margin bersih hanya ${f1(margin)}% dari omzet. Sedikit saja omzet turun, usaha bisa langsung rugi.` });
  else if (margin < 15) kurang(4, { judul: "Margin bersih masih tipis", penjelasan: `Margin bersih ${f1(margin)}%. Ada, tetapi belum memberi bantalan yang aman.` });

  if (balikModal === null) kurang(10, { judul: "Modal belum bisa kembali", penjelasan: "Dengan laba saat ini, modal tidak akan kembali. Struktur biaya atau harga perlu ditinjau ulang." });
  else if (balikModal > 36) kurang(12, { judul: "Balik modal terlalu lama", penjelasan: `Estimasi balik modal ${Math.round(balikModal)} bulan, jauh di atas rentang wajar 12-24 bulan.` });
  else if (balikModal > 24) kurang(6, { judul: "Balik modal agak lama", penjelasan: `Estimasi balik modal ${Math.round(balikModal)} bulan, di atas rentang wajar 12-24 bulan.` });

  if (i.kanal.length === 1) kurang(5, { judul: "Terlalu bergantung pada satu kanal", penjelasan: "Penjualan hanya lewat satu kanal. Jika kanal itu sepi atau aturannya berubah, omzet langsung terpukul." });
  if (adaOjol && hppPct > 35) kurang(5, { judul: "Komisi ojol menggerus margin", penjelasan: `Dengan HPP ${f1(hppPct)}% dan komisi aplikasi sekitar 20%, penjualan lewat ojol online nyaris tidak menyisakan untung.` });

  skor = Math.max(5, Math.min(98, Math.round(skor)));
  const label = skor >= 75 ? "Sehat" : skor >= 50 ? "Perlu Perbaikan" : "Berisiko";

  isu.sort((a, b) => b.bobot - a.bobot);
  const temuan = isu.slice(0, 3).map((x) => x.temuan);
  const isian: Temuan[] = [
    { judul: "Struktur biaya relatif sehat", penjelasan: "Rasio HPP, sewa, dan gaji Anda berada di rentang wajar. Fokus berikutnya adalah menjaga konsistensi." },
    { judul: "Peluang tumbuh ada di penjualan", penjelasan: "Dengan biaya yang terkendali, kenaikan omzet akan lebih banyak jatuh menjadi laba." },
    { judul: "Angka rutin perlu dipantau", penjelasan: "Usaha sehat tetap perlu pencatatan bulanan agar kebocoran kecil cepat terlihat." },
  ];
  for (const t of isian) if (temuan.length < 3) temuan.push(t);

  const ringkasan =
    label === "Sehat" ? "Usaha Anda terlihat sehat secara angka, dengan beberapa hal kecil yang bisa dioptimalkan."
    : label === "Perlu Perbaikan" ? "Usaha Anda berjalan, tetapi ada kebocoran biaya yang menggerus keuntungan."
    : "Angka usaha Anda menunjukkan risiko tinggi dan perlu dibenahi sebelum makin menggerus modal.";

  return { skor, label, hppPct, sewaPct, gajiPct, laba, margin, balikModal, temuan, ringkasan };
}

export function validasi(i: Partial<Input>): string | null {
  const p = (n: unknown) => typeof n === "number" && Number.isFinite(n);
  if (!i.jenis || !i.tahap) return "Data jenis usaha belum lengkap.";
  if (!p(i.omzet) || i.omzet! <= 0) return "Omzet harus lebih dari 0.";
  if (!p(i.harga) || i.harga! <= 0) return "Harga jual harus lebih dari 0.";
  if (!p(i.hpp) || i.hpp! < 0 || i.hpp! > i.harga!) return "HPP tidak boleh lebih besar dari harga jual.";
  if (!p(i.modal) || i.modal! < 0 || !p(i.sewa) || i.sewa! < 0 || !p(i.gaji) || i.gaji! < 0) return "Nilai tidak boleh negatif.";
  if (!Array.isArray(i.kanal) || i.kanal.length === 0) return "Pilih minimal satu kanal penjualan.";
  if (!i.masalah) return "Pilih masalah terbesar.";
  return null;
}
