import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan (404)",
  description:
    "Halaman yang kamu cari tidak ditemukan. Kembali ke beranda EduCorner untuk melanjutkan perjalanan menemukan cita-citamu.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center px-4 py-12">
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-20 left-10 w-32 h-32 bg-pink-200 rounded-full opacity-20 motion-safe:animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-200 rounded-full opacity-20 motion-safe:animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-5 w-20 h-20 bg-blue-200 rounded-full opacity-20 motion-safe:animate-pulse delay-500" />
      </div>

      <div className="relative z-10 max-w-md w-full text-center">
        {/* Logo */}
        <div className="mb-8">
          <Image
            src="/icons/icon-192.png"
            alt="Logo EduCorner: SahabatMimpi"
            width={80}
            height={80}
            className="w-20 h-20 mx-auto mb-4"
            priority
          />
          <p className="text-2xl font-bold text-gray-800">EduCorner</p>
          <p className="text-sm text-gray-600">SahabatMimpi</p>
        </div>

        {/* 404 Message */}
        <div className="mb-8">
          <p className="text-6xl font-bold text-[#E11D48] mb-3" aria-hidden="true">
            404
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Halaman Tidak Ditemukan
          </h1>
          <p className="text-gray-600 mb-6">
            Maaf, halaman yang kamu cari tidak dapat ditemukan. Mungkin halaman
            tersebut telah dipindahkan atau sudah tidak tersedia.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link
            href="/"
            className="block w-full bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold py-3.5 px-6 rounded-xl transition-colors"
          >
            Kembali ke Beranda
          </Link>

          <Link
            href="/kuis"
            className="block w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3.5 px-6 rounded-xl transition-colors"
          >
            Mulai Kuis Cita-Cita
          </Link>

          <Link
            href="/history"
            className="block w-full bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 font-semibold py-3.5 px-6 rounded-xl transition-colors"
          >
            Lihat Riwayat Hasil
          </Link>
        </div>

        {/* Footer Message */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-600">
            Butuh bantuan?{" "}
            <a
              href="mailto:educorner.my.id@gmail.com"
              className="text-[#E11D48] hover:underline font-semibold"
            >
              Hubungi kami
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
