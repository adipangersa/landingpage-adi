import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/config";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Adi Pangersa | Konsultan FnB untuk UMKM",
  description: "Cek kelayakan usaha FnB Anda gratis: dapatkan skor, 3 temuan utama, lalu konsultasi 30 menit bersama praktisi FnB.",
  openGraph: {
    title: "Usaha FnB Anda layak jalan, atau perlu dibenahi dulu?",
    description: "Cek skor kelayakan usaha FnB gratis dan konsultasi bersama praktisi.",
    url: SITE.url, siteName: SITE.nama, locale: "id_ID", type: "website",
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={dmSans.variable}>
      <body>{children}</body>
    </html>
  );
}
