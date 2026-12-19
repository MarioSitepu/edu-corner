import Link from "next/link";
import { SITE_FULL_NAME, SITE_ORG_FOUNDER } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-[#FCE7F3] bg-white/85 backdrop-blur-sm py-6 px-4 sm:px-6 md:px-10 lg:px-16">
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-xs sm:text-sm text-[#4B5563] font-medium">
          © 2026 {SITE_ORG_FOUNDER}. {SITE_FULL_NAME}.
        </p>
        <nav
          aria-label="Navigasi footer"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm"
        >
          <Link href="/" className="text-[#4B5563] hover:text-[#E11D48] font-medium py-1">
            Beranda
          </Link>
          <Link href="/kuis" className="text-[#4B5563] hover:text-[#E11D48] font-medium py-1">
            Kuis Cita-Cita
          </Link>
          <Link href="/profesi" className="text-[#4B5563] hover:text-[#E11D48] font-medium py-1">
            12 Profesi
          </Link>
          <Link href="/history" className="text-[#4B5563] hover:text-[#E11D48] font-medium py-1">
            Riwayat
          </Link>
          <Link href="/tentang" className="text-[#4B5563] hover:text-[#E11D48] font-medium py-1">
            Tentang
          </Link>
          <Link
            href="/kebijakan-privasi"
            className="text-[#4B5563] hover:text-[#E11D48] font-medium py-1"
          >
            Kebijakan Privasi
          </Link>
          <a
            href="mailto:educorner.my.id@gmail.com"
            className="text-[#4B5563] hover:text-[#E11D48] font-medium py-1"
          >
            Kontak
          </a>
        </nav>
      </div>
    </footer>
  );
}
