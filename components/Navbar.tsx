import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <nav aria-label="Navigasi utama" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-bold text-navy">Adi Pangersa</Link>
        <ul className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
          <li><a href="/#layanan" className="hover:text-navy">Layanan</a></li>
          <li><a href="/#tentang" className="hover:text-navy">Tentang</a></li>
          <li><a href="/#faq" className="hover:text-navy">FAQ</a></li>
        </ul>
        <Link href="/cek-kelayakan" className="btn btn-primary !min-h-[44px] !px-4 text-sm">Cek Kelayakan</Link>
      </nav>
    </header>
  );
}
