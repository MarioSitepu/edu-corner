import Image from "next/image";
import Link from "next/link";

interface SiteHeaderProps {
  currentPath?: "/" | "/profesi" | "/tentang" | "/kebijakan-privasi" | "/history";
}

export default function SiteHeader({ currentPath }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-custom border-b border-[#FCE7F3]/50 px-4 sm:px-6 md:px-10 lg:px-16 py-2.5 md:py-3 shadow-sm">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-3 sm:gap-4">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group min-w-0">
          <div
            className="shrink-0 p-1.5 sm:p-2 rounded-lg transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
            style={{
              boxShadow:
                "0px 4px 30px -4px rgba(255, 77, 109, 0.2), 0px 0px 20px rgba(255, 77, 109, 0.1)",
              background:
                "linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 240, 243, 0.9) 100%)",
            }}
          >
            <Image
              src="/icons/logo-72.webp"
              alt=""
              width={36}
              height={36}
              className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm sm:text-lg md:text-xl font-bold bg-gradient-to-r from-[#E11D48] to-[#FF4D6D] bg-clip-text text-transparent leading-tight tracking-[-0.02em] truncate">
              EduCorner: SahabatMimpi
            </span>
            <span className="hidden md:block text-xs md:text-sm text-[#555555]">
              Temukan potensi diri dan wujudkan mimpi langkah demi langkah.
            </span>
          </div>
        </Link>

        <nav aria-label="Navigasi utama" className="flex items-center gap-1 sm:gap-2 shrink-0">
          <Link
            href="/profesi"
            aria-current={currentPath === "/profesi" ? "page" : undefined}
            className={`text-xs sm:text-sm font-semibold px-2.5 sm:px-3 py-2.5 rounded-xl transition-colors ${
              currentPath === "/profesi"
                ? "text-[#BE123C] bg-[#FFF0F3]"
                : "text-[#4B5563] hover:text-[#E11D48]"
            }`}
          >
            Profesi
          </Link>
          <Link
            href="/history"
            aria-current={currentPath === "/history" ? "page" : undefined}
            className={`hidden sm:inline-flex text-sm font-semibold px-3 py-2.5 rounded-xl transition-colors ${
              currentPath === "/history"
                ? "text-[#BE123C] bg-[#FFF0F3]"
                : "text-[#4B5563] hover:text-[#E11D48]"
            }`}
          >
            Riwayat
          </Link>
          <Link
            href="/kuis"
            className="text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#E11D48] to-[#FF4D6D] hover:opacity-95 px-3.5 sm:px-4 py-2.5 rounded-xl shadow-sm transition-all"
          >
            Mulai Kuis
          </Link>
        </nav>
      </div>
    </header>
  );
}
