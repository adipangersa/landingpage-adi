import { SITE, waLink } from "@/lib/config";
import { IconInstagram, IconMail } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted md:flex-row">
        <p>© {new Date().getFullYear()} Adi Pangersa. Hak cipta dilindungi.</p>
        <div className="flex items-center gap-5">
          <a href={waLink()} className="font-medium hover:text-navy">WhatsApp</a>
          <a href="/kebijakan-privasi" className="hover:text-navy">Kebijakan Privasi</a>
          <a href={SITE.instagram} aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-xl hover:bg-soft2"><IconInstagram /></a>
          <a href={`mailto:${SITE.email}`} aria-label="Email" className="flex h-11 w-11 items-center justify-center rounded-xl hover:bg-soft2"><IconMail /></a>
        </div>
      </div>
    </footer>
  );
}
