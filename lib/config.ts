// Semua data kontak & ID ada di sini. Ganti nilai di bawah, lalu simpan.
export const SITE = {
  nama: "Adi Pangersa",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://adipangersa.com",
  whatsapp: "62XXXXXXXXXX", // GANTI: format 62812xxxxxxx tanpa + atau spasi
  instagram: "https://instagram.com/GANTI", // GANTI
  email: "halo@GANTI.com", // GANTI
  pixelId: "PIXEL_ID", // GANTI dengan Meta Pixel ID
  ga4Id: "", // Opsional, contoh: G-XXXXXXX
};

export function waLink(pesan?: string) {
  const q = pesan ? `?text=${encodeURIComponent(pesan)}` : "";
  return `https://wa.me/${SITE.whatsapp}${q}`;
}
