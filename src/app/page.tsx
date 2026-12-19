import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import StructuredData from "@/components/StructuredData";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { PROFESSIONS } from "@/lib/professions";
import {
  OG_IMAGE_PATH,
  SITE_ALTERNATE_NAME,
  SITE_FULL_NAME,
  SITE_LANG,
  SITE_ORG_FOUNDER,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const STEPS = [
  {
    number: "1",
    title: "Pilih Karakter & Nama",
    description:
      "Mulai dengan memilih karakter favoritmu dan memasukkan nama agar pengalaman kuis terasa seru dan personal.",
  },
  {
    number: "2",
    title: "Jawab 32 Soal MBTI Bergambar",
    description:
      "Pilih jawaban yang paling menggambarkan dirimu. Progres tersimpan otomatis dan bisa diselesaikan sekitar 10 menit.",
  },
  {
    number: "3",
    title: "Temukan Profesi & Unduh PDF",
    description:
      "Dapatkan kode kepribadian, 3 rekomendasi profesi terbaik, tokoh inspiratif, penjelasan AI, serta laporan PDF siap unduh.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Apakah kuis cita-cita di EduCorner gratis?",
    answer:
      "Ya, seluruh fitur kuis cita-cita, rekomendasi profesi, penjelasan profesi, dan unduh hasil PDF di EduCorner: SahabatMimpi dapat digunakan gratis tanpa perlu membuat akun.",
  },
  {
    question: "Untuk jenjang sekolah apa kuis ini dirancang?",
    answer:
      "EduCorner: SahabatMimpi dirancang khusus dengan bahasa yang ramah dan visual menarik untuk siswa SD, SMP, hingga SMA di Indonesia, serta dapat dimanfaatkan guru atau orang tua sebagai pendamping eksplorasi minat bakat.",
  },
  {
    question: "Berapa lama waktu yang dibutuhkan untuk menyelesaikan kuis?",
    answer:
      "Terdapat 32 pertanyaan interaktif bergambar berbasis kepribadian MBTI yang rata-rata dapat diselesaikan dalam waktu sekitar 5 hingga 10 menit.",
  },
  {
    question: "Apa saja yang didapatkan setelah menyelesaikan kuis?",
    answer:
      "Siswa akan mendapatkan tipe kepribadian MBTI, 3 rekomendasi bidang profesi yang paling cocok beserta persentase kecocokan, daftar tokoh inspiratif, penjelasan profesi, dan opsi mengunduh hasil dalam format PDF.",
  },
  {
    question: "Apakah hasil kuis bisa dilihat kembali?",
    answer:
      "Bisa. Hasil kuis dapat langsung diunduh sebagai file PDF di halaman hasil, atau dilihat kembali di halaman Riwayat yang tersimpan khusus di browser perangkatmu demi privasi.",
  },
];

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_FULL_NAME,
      alternateName: SITE_ALTERNATE_NAME,
      description:
        "Platform kuis cita-cita dan minat bakat berbasis MBTI gratis untuk siswa SD, SMP, dan SMA di Indonesia.",
      inLanguage: SITE_LANG,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_FULL_NAME,
      alternateName: SITE_ALTERNATE_NAME,
      url: SITE_URL,
      email: "educorner.my.id@gmail.com",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.webp`,
        width: 800,
        height: 800,
      },
      sameAs: ["https://github.com/MarioSitepu/edu-corner"],
      foundingOrganization: {
        "@type": "Organization",
        name: SITE_ORG_FOUNDER,
      },
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#webapp`,
      name: SITE_FULL_NAME,
      url: SITE_URL,
      image: `${SITE_URL}${OG_IMAGE_PATH}`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web Browser",
      isAccessibleForFree: true,
      inLanguage: SITE_LANG,
      description:
        "Aplikasi web interaktif kuis kepribadian MBTI 32 soal untuk membantu siswa menemukan cita-cita dan rekomendasi dari 12 bidang profesi.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "IDR",
      },
      audience: {
        "@type": "EducationalAudience",
        educationalRole: "student",
      },
      provider: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "Kuis Cita-Cita & Minat Bakat Siswa Gratis | EduCorner",
      description:
        "Temukan cita-cita dan profesi impianmu lewat kuis MBTI 32 soal gratis untuk siswa SD, SMP, dan SMA. Lengkap dengan tokoh inspiratif dan unduh hasil PDF.",
      inLanguage: SITE_LANG,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#webapp` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}${OG_IMAGE_PATH}`,
        width: 1200,
        height: 630,
      },
      dateModified: "2026-12-18",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <StructuredData data={homeStructuredData} />
      <div className="min-h-screen bg-gradient-to-br from-[#FFF0F3] via-[#FFF5F7] to-[#FFF0F3] relative overflow-x-hidden flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#E11D48] focus:text-white focus:font-semibold focus:px-4 focus:py-2.5 focus:rounded-xl focus:shadow-lg"
        >
          Lewati ke konten utama
        </a>
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#FFB6C1] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" />
          <div
            className="absolute top-40 right-10 w-72 h-72 bg-[#DCFCE7] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute -bottom-32 left-1/2 w-96 h-96 bg-[#FFE4E9] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"
            style={{ animationDelay: "2s" }}
          />

          {/* Fun Floating Shapes */}
          <div
            className="absolute top-1/4 left-[5%] w-16 h-16 bg-purple-300/30 rounded-lg rotate-12 motion-safe:animate-bounce"
            style={{ animationDuration: "3s", animationDelay: "0.5s" }}
          />
          <div
            className="absolute top-1/3 right-[10%] w-12 h-12 bg-yellow-300/40 rounded-full motion-safe:animate-bounce"
            style={{ animationDuration: "4s", animationDelay: "1s" }}
          />
          <div
            className="absolute bottom-1/4 left-[15%] w-20 h-20 bg-green-300/30 rounded-full motion-safe:animate-pulse"
            style={{ animationDuration: "2.5s" }}
          />
          <div
            className="absolute top-[60%] right-[5%] w-14 h-14 bg-pink-300/35 rounded-lg rotate-45 motion-safe:animate-pulse"
            style={{ animationDuration: "3.5s" }}
          />

          {/* Star shapes */}
          <div className="absolute top-[15%] right-[20%] text-4xl opacity-20 motion-safe:animate-pulse" style={{ animationDuration: "2s" }}>
            ⭐
          </div>
          <div
            className="absolute bottom-[20%] right-[15%] text-3xl opacity-20 motion-safe:animate-pulse"
            style={{ animationDuration: "2.8s", animationDelay: "0.5s" }}
          >
            ✨
          </div>
          <div
            className="absolute top-[45%] left-[8%] text-3xl opacity-20 motion-safe:animate-bounce"
            style={{ animationDuration: "3.5s", animationDelay: "1s" }}
          >
            🌟
          </div>
        </div>

        <SiteHeader currentPath="/" />

        {/* Main Content */}
        <main
          id="main-content"
          className="flex-1 container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pb-16 pt-6 sm:pt-8 md:pt-10 max-w-[1200px] relative z-10"
        >
          {/* Hero Section */}
          <section className="text-center mb-12 sm:mb-16">
            <div className="flex justify-center mb-4 sm:mb-5 md:mb-6">
              <div
                className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full backdrop-blur-sm"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(236, 252, 203, 0.95) 0%, rgba(217, 249, 157, 0.7) 100%)",
                  border: "1.5px solid rgba(132, 204, 22, 0.5)",
                }}
              >
                <span className="text-xs sm:text-sm font-bold text-[#3F6212] tracking-wide flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#4D7C0F] rounded-full" aria-hidden="true" />
                  Kuis Cita-Cita Gratis · SD, SMP, SMA
                </span>
              </div>
            </div>

            <h1
              className="font-bold text-[#111827] mb-3 sm:mb-4 px-2 sm:px-4 max-w-4xl mx-auto"
              style={{
                fontSize: "clamp(34px, 7.5vw, 66px)",
                letterSpacing: "-0.025em",
                lineHeight: 1.06,
                textShadow: "0px 2px 10px rgba(0, 0, 0, 0.04)",
              }}
            >
              Temukan{" "}
              <span className="relative inline-block">
                <span className="relative z-10">cita-cita</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1.5 left-0 right-0 h-3 sm:h-4 md:h-5 bg-gradient-to-r from-[#FFB6C1] via-[#FFC0CB] to-[#FFB6C1] opacity-75 -z-10 rounded-sm transform rotate-[-1deg]"
                />
              </span>{" "}
              dan profesi impianmu.
            </h1>

            <p className="text-[#4B5563] max-w-[680px] mx-auto leading-relaxed mt-3 sm:mt-4 px-2 sm:px-4 text-base sm:text-lg md:text-xl font-medium">
              Ikuti{" "}
              <strong className="font-semibold text-[#111827]">
                kuis kepribadian MBTI 32 soal bergambar
              </strong>{" "}
              tanpa login. Dalam sekitar 10 menit, dapatkan 3 rekomendasi profesi, tokoh
              inspiratif, dan hasil PDF siap unduh.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 mt-7 sm:mt-9 px-2 sm:px-4">
              <Link
                href="/kuis"
                className="group relative bg-gradient-to-r from-[#E11D48] to-[#FF4D6D] text-white font-bold px-8 sm:px-10 py-4 sm:py-5 rounded-2xl flex items-center justify-center gap-3 w-full sm:w-auto sm:min-w-[300px] text-base transition-all duration-300 hover:scale-[1.03] hover:shadow-xl active:scale-100 overflow-hidden"
                style={{
                  boxShadow:
                    "0px 8px 20px -5px rgba(225, 29, 72, 0.4), 0px 0px 0px 1px rgba(225, 29, 72, 0.1)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"
                />
                <svg
                  width="20"
                  height="20"
                  className="text-white relative z-10"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
                </svg>
                <span className="relative z-10">Mulai Kuis Cita-Cita</span>
              </Link>

              <Link
                href="/history"
                className="bg-white/90 hover:bg-white text-[#111827] font-semibold px-6 py-4 sm:py-5 rounded-2xl border border-[#FFD4E5] hover:border-[#FF4D6D] w-full sm:w-auto text-base transition-all shadow-sm"
              >
                Lihat Riwayat Hasil
              </Link>
            </div>
          </section>

          {/* Video Section */}
          <section aria-labelledby="video-heading" className="mb-16 sm:mb-20 px-1 sm:px-4">
            <h2 id="video-heading" className="sr-only">
              Video Pengenalan Miemi dan Pesan Rahasia untuk Anak Hebat
            </h2>
            <div className="max-w-[800px] mx-auto">
              <div
                className="w-full border-4 border-white/90 rounded-3xl overflow-hidden bg-black transition-shadow duration-300 hover:shadow-2xl"
                style={{
                  boxShadow:
                    "0px 25px 50px -12px rgba(0, 0, 0, 0.25), 0px 0px 0px 1px rgba(255, 255, 255, 0.1)",
                }}
              >
                <YouTubeEmbed
                  videoId="JcSzhYipUc4"
                  title="Miemi dan Pesan Rahasia untuk Anak Hebat"
                  posterSrc="/video-poster.webp"
                  posterSrcSet="/video-poster-640.webp 640w, /video-poster.webp 1280w"
                  isLcp
                />
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section aria-labelledby="cara-kerja-heading" className="mb-16 sm:mb-20">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <h2
                id="cara-kerja-heading"
                className="text-2xl sm:text-3xl font-bold text-[#111827] mb-2"
              >
                Cara Kerja Kuis Cita-Cita
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563]">
                Tiga langkah sederhana untuk membantu siswa memahami kepribadian dan
                arah minat kariernya.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {STEPS.map((step) => (
                <article
                  key={step.number}
                  className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-[#FCE7F3] shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFE4E9] to-[#FFD4E5] text-[#BE123C] font-bold text-lg flex items-center justify-center mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-bold text-[#111827] mb-2">{step.title}</h3>
                  <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* 12 Professions */}
          <section aria-labelledby="profesi-heading" className="mb-16 sm:mb-20">
            <div className="bg-white/85 backdrop-blur-sm rounded-3xl p-6 sm:p-8 md:p-10 border border-[#FCE7F3] shadow-sm">
              <div className="text-center max-w-2xl mx-auto mb-7">
                <h2
                  id="profesi-heading"
                  className="text-2xl sm:text-3xl font-bold text-[#111827] mb-2"
                >
                  12 Bidang Profesi yang Dapat Ditemukan
                </h2>
                <p className="text-sm sm:text-base text-[#4B5563]">
                  Hasil kuis mencocokkan profil kepribadian MBTI kamu dengan 12 pilihan
                  profesi lengkap beserta deskripsi dan tokoh inspiratifnya.
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {PROFESSIONS.map((profession) => (
                  <li key={profession.slug}>
                    <Link
                      href={`/profesi/${profession.slug}`}
                      className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#FFF5F7] border border-[#FFE4E9] hover:border-[#FF4D6D] text-[#1F2937] font-medium text-sm sm:text-base transition-colors"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full bg-[#FF4D6D] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate group-hover:text-[#BE123C] transition-colors">
                          {profession.name}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-[#BE123C] text-sm shrink-0 opacity-70 group-hover:opacity-100"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="text-center mt-6">
                <Link
                  href="/profesi"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#BE123C] hover:underline py-2"
                >
                  <span>Jelajahi detail semua 12 profesi</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section aria-labelledby="faq-heading" className="max-w-3xl mx-auto mb-8">
            <div className="text-center mb-8">
              <h2
                id="faq-heading"
                className="text-2xl sm:text-3xl font-bold text-[#111827] mb-2"
              >
                Pertanyaan yang Sering Diajukan
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563]">
                Informasi singkat untuk siswa, guru, dan orang tua mengenai EduCorner:
                SahabatMimpi.
              </p>
            </div>
            <div className="space-y-3">
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.question}
                  className="group bg-white/90 rounded-2xl border border-[#FCE7F3] px-5 py-4 shadow-sm"
                >
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-[#111827] text-base">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="text-[#E11D48] font-bold text-xl leading-none transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
          {/* Closing CTA */}
          <section
            aria-labelledby="cta-penutup-heading"
            className="max-w-3xl mx-auto mt-14 mb-4 text-center bg-gradient-to-r from-[#FFE4E9] via-[#FFF0F3] to-[#ECFCCB]/70 border border-[#FFD4E5] rounded-3xl px-6 py-8 sm:px-10 sm:py-10 shadow-sm"
          >
            <h2
              id="cta-penutup-heading"
              className="text-2xl sm:text-3xl font-bold text-[#111827] mb-2"
            >
              Siap tahu profesi yang cocok buatmu?
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] mb-6">
              Gratis · 32 soal · Sekitar 10 menit · Tanpa akun
            </p>
            <Link
              href="/kuis"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E11D48] to-[#FF4D6D] hover:opacity-95 text-white font-bold px-8 py-4 rounded-2xl shadow-md text-base transition-all"
            >
              Mulai Kuis Cita-Cita Gratis
            </Link>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
