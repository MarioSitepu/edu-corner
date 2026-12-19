import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import StructuredData from "@/components/StructuredData";
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_FULL_NAME,
  SITE_LANG,
  SITE_LOCALE,
  SITE_NAME,
  SITE_ORG_FOUNDER,
  SITE_URL,
} from "@/lib/site";

const TITLE = "Kebijakan Privasi";
const DESCRIPTION =
  "Informasi cara EduCorner: SahabatMimpi mengumpulkan, menyimpan, melindungi, dan menghapus data kuis cita-cita siswa.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/kebijakan-privasi",
  },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/kebijakan-privasi`,
    type: "website",
    locale: SITE_LOCALE,
    siteName: SITE_FULL_NAME,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: `${TITLE} - ${SITE_FULL_NAME}`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_PATH,
        alt: `${TITLE} - ${SITE_FULL_NAME}`,
      },
    ],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/kebijakan-privasi#webpage`,
      url: `${SITE_URL}/kebijakan-privasi`,
      name: `${TITLE} | ${SITE_NAME}`,
      description: DESCRIPTION,
      inLanguage: SITE_LANG,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      dateModified: "2026-12-18",
      breadcrumb: { "@id": `${SITE_URL}/kebijakan-privasi#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/kebijakan-privasi#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Kebijakan Privasi",
          item: `${SITE_URL}/kebijakan-privasi`,
        },
      ],
    },
  ],
};

export default function KebijakanPrivasiPage() {
  return (
    <>
      <StructuredData data={structuredData} />
      <div className="min-h-screen bg-gradient-to-br from-[#FFF0F3] via-[#FFF5F7] to-[#FFF0F3] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#E11D48] focus:text-white focus:font-semibold focus:px-4 focus:py-2.5 focus:rounded-xl focus:shadow-lg"
        >
          Lewati ke konten utama
        </a>

        <SiteHeader currentPath="/kebijakan-privasi" />

        <main
          id="main-content"
          className="flex-1 container mx-auto max-w-3xl px-4 sm:px-6 md:px-8 py-10 sm:py-12"
        >
          <article className="bg-white/95 rounded-3xl border border-[#FCE7F3] shadow-sm p-6 sm:p-8 md:p-10 space-y-6 text-[#374151] leading-relaxed">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#111827] tracking-[-0.02em] mb-2">
                Kebijakan Privasi
              </h1>
              <p className="text-sm text-[#555555]">
                Terakhir diperbarui: 18 Desember 2026
              </p>
            </div>

            <p>
              Kebijakan privasi ini menjelaskan bagaimana {SITE_FULL_NAME} (dikelola oleh{" "}
              {SITE_ORG_FOUNDER}) menangani data saat siswa, guru, atau orang tua
              menggunakan situs web ini.
            </p>

            <section>
              <h2 className="text-xl font-bold text-[#111827] mb-2">
                1. Data yang Dikumpulkan
              </h2>
              <p>
                EduCorner tidak mewajibkan pembuatan akun atau login untuk mengikuti
                kuis. Saat kamu menyelesaikan kuis, data berikut dikirim dan disimpan:
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Nama yang kamu masukkan pada formulir awal kuis.</li>
                <li>Karakter pilihan yang kamu pilih.</li>
                <li>Kode kepribadian MBTI hasil perhitungan kuis.</li>
                <li>
                  Tiga rekomendasi bidang profesi teratas beserta persentase
                  kecocokannya.
                </li>
                <li>Waktu penyelesaian kuis.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#111827] mb-2">
                2. Penyimpanan Lokal (Browser)
              </h2>
              <p>
                Browser perangkatmu menyimpan progres kuis yang sedang berlangsung,
                pilihan efek suara, dan riwayat hasil kuis pribadi melalui{" "}
                <code>localStorage</code>. Halaman{" "}
                <Link href="/history" className="text-[#BE123C] underline font-medium">
                  Riwayat
                </Link>{" "}
                hanya membaca data dari perangkatmu sendiri dan tidak menampilkan hasil
                milik pengguna lain. Kamu dapat menghapusnya kapan saja lewat tombol{" "}
                <em>Hapus Riwayat Perangkat Ini</em>.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#111827] mb-2">
                3. Penyimpanan Database & Akses Admin
              </h2>
              <p>
                Hasil kuis disimpan di database PostgreSQL (Neon) agar guru atau admin
                kegiatan dapat merekap hasil belajar dan mengunduh laporan PDF melalui
                panel admin yang dilindungi autentikasi JWT. Kami tidak menjual atau
                menyewakan data siswa kepada pihak mana pun.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#111827] mb-2">
                4. Layanan Pihak Ketiga
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Groq AI:</strong> digunakan saat pengguna membuka fitur
                  penjelasan profesi. Hanya nama bidang profesi yang dikirim, bukan nama
                  pribadi siswa.
                </li>
                <li>
                  <strong>Google Analytics:</strong> digunakan untuk memahami statistik
                  kunjungan secara agregat dan anonim guna meningkatkan kualitas situs.
                </li>
                <li>
                  <strong>YouTube (youtube-nocookie.com):</strong> video pengenalan baru
                  dimuat setelah kamu menekan tombol putar.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#111827] mb-2">
                5. Privasi Anak & Permintaan Penghapusan Data
              </h2>
              <p>
                Karena layanan ini ditujukan untuk pelajar termasuk anak usia sekolah
                dasar, kami menganjurkan pendampingan guru atau orang tua. Siswa dapat
                menggunakan nama panggilan saat mengikuti kuis jika diinginkan. Orang tua
                atau guru dapat meminta penghapusan data hasil kuis dari database kapan
                saja melalui email{" "}
                <a
                  href="mailto:educorner.my.id@gmail.com"
                  className="text-[#BE123C] font-semibold underline"
                >
                  educorner.my.id@gmail.com
                </a>
                .
              </p>
            </section>
          </article>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
