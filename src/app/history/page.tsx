"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {
  clearLocalHistory,
  getLocalHistory,
  type LocalHistoryEntry,
} from "@/lib/local-history";
import { getProfessionByName } from "@/lib/professions";

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HistoryPage() {
  const [history, setHistory] = useState<LocalHistoryEntry[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setHistory(getLocalHistory());
    setLoaded(true);
  }, []);

  const handleClear = () => {
    if (window.confirm("Hapus semua riwayat kuis yang tersimpan di perangkat ini?")) {
      clearLocalHistory();
      setHistory([]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF0F3] via-[#FFF5F7] to-[#FFF0F3] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#E11D48] focus:text-white focus:font-semibold focus:px-4 focus:py-2.5 focus:rounded-xl focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>

      <SiteHeader currentPath="/history" />

      <main id="main-content" className="flex-1 py-10 sm:py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-3">
              Riwayat Hasil Kuis Kamu
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] max-w-2xl mx-auto">
              Demi privasi siswa, riwayat di bawah ini hanya disimpan di browser
              perangkat ini dan tidak menampilkan hasil milik pengguna lain.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4B5563] hover:text-[#E11D48] py-2"
            >
              <span aria-hidden="true">←</span>
              <span>Kembali ke Beranda</span>
            </Link>

            {loaded && history.length > 0 ? (
              <button
                type="button"
                onClick={handleClear}
                className="text-sm font-semibold text-[#BE123C] hover:bg-[#FFE4E9] border border-[#FFD4E5] px-4 py-2 rounded-xl transition-colors"
              >
                Hapus Riwayat Perangkat Ini
              </button>
            ) : null}
          </div>

          {!loaded ? (
            <div className="bg-white rounded-2xl shadow-sm border border-[#FCE7F3] p-12 text-center">
              <p className="text-[#4B5563]">Memuat riwayat...</p>
            </div>
          ) : history.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-sm border border-[#FCE7F3] p-10 sm:p-12 text-center">
              <h2 className="text-2xl font-bold text-[#111827] mb-3">
                Belum Ada Riwayat di Perangkat Ini
              </h2>
              <p className="text-[#4B5563] mb-6 max-w-md mx-auto">
                Selesaikan kuis cita-cita 32 soal untuk melihat hasil kepribadian MBTI
                dan 3 rekomendasi profesimu di sini.
              </p>
              <Link
                href="/kuis"
                className="inline-flex items-center justify-center bg-gradient-to-r from-[#E11D48] to-[#FF4D6D] hover:opacity-95 text-white font-bold px-8 py-3.5 rounded-2xl shadow-md transition-all"
              >
                Mulai Kuis Cita-Cita
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl shadow-sm border border-[#FCE7F3] p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-4 border-b border-[#FFF0F3]">
                    <div>
                      <h2 className="text-xl font-bold text-[#111827]">{item.nama}</h2>
                      <p className="text-sm text-[#4B5563] mt-0.5">
                        Karakter: <strong className="text-[#111827]">{item.karakter}</strong>
                        {item.mbtiCode ? (
                          <>
                            {" · "}MBTI:{" "}
                            <strong className="text-[#BE123C]">{item.mbtiCode}</strong>
                          </>
                        ) : null}
                      </p>
                    </div>
                    <time
                      dateTime={item.createdAt}
                      className="text-xs sm:text-sm text-[#555555] shrink-0"
                    >
                      {formatDate(item.createdAt)}
                    </time>
                  </div>

                  {item.topCareers.length > 0 ? (
                    <div className="mt-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#555555] mb-2.5">
                        Rekomendasi Profesi
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {item.topCareers.map((career) => {
                          const matched = getProfessionByName(career.name);
                          const content = (
                            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#FFF5F7] border border-[#FFE4E9] hover:border-[#FF4D6D] transition-colors">
                              <span className="text-sm font-semibold text-[#111827]">
                                {career.position}. {career.name}
                              </span>
                              <span className="text-xs font-bold text-[#BE123C] shrink-0">
                                {career.matchPercent}%
                              </span>
                            </div>
                          );
                          return (
                            <li key={`${item.id}-${career.position}`}>
                              {matched ? (
                                <Link href={`/profesi/${matched.slug}`}>{content}</Link>
                              ) : (
                                content
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ) : null}
                </article>
              ))}

              <div className="pt-4 text-center">
                <Link
                  href="/kuis"
                  className="inline-flex items-center justify-center bg-gradient-to-r from-[#E11D48] to-[#FF4D6D] hover:opacity-95 text-white font-bold px-8 py-4 rounded-2xl shadow-md transition-all"
                >
                  Coba Kuis Lagi
                </Link>
              </div>
            </div>
          )}

          <p className="text-xs text-center text-[#555555] mt-8">
            Ingin tahu bagaimana data kuis dikelola? Baca{" "}
            <Link href="/kebijakan-privasi" className="text-[#BE123C] underline font-medium">
              Kebijakan Privasi
            </Link>
            .
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
