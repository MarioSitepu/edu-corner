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

const TITLE = "Tentang EduCorner: SahabatMimpi";
const DESCRIPTION =
  "Kenali EduCorner: SahabatMimpi, platform kuis cita-cita gratis karya KKN T31 Margo Lestari untuk membantu siswa SD, SMP, dan SMA mengeksplorasi minat bakat.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/tentang",
  },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/tentang`,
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

const TEAM = [
  {
    name: "Mario Fransiskus Sitepu",
    role: "Project Manager & Backend Developer",
  },
  {
    name: "Elfa Noviana Sari",
    role: "Frontend Developer & UI/UX",
  },
  {
    name: "George Haansraj",
    role: "Web Logic & Content Creator",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/tentang#webpage`,
      url: `${SITE_URL}/tentang`,
      name: `${TITLE} | ${SITE_NAME}`,
      description: DESCRIPTION,
      inLanguage: SITE_LANG,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      breadcrumb: { "@id": `${SITE_URL}/tentang#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/tentang#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Tentang",
          item: `${SITE_URL}/tentang`,
        },
      ],
    },
  ],
};

export default function TentangPage() {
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

        <SiteHeader currentPath="/tentang" />

        <main
          id="main-content"
          className="flex-1 container mx-auto max-w-3xl px-4 sm:px-6 md:px-8 py-10 sm:py-12"
        >
          <article className="bg-white/95 rounded-3xl border border-[#FCE7F3] shadow-sm p-6 sm:p-8 md:p-10 space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#3F6212] uppercase tracking-wide mb-2">
                {SITE_ORG_FOUNDER}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#111827] tracking-[-0.02em]">
                Tentang EduCorner: SahabatMimpi
              </h1>
            </div>

            <p className="text-base text-[#374151] leading-relaxed">
              EduCorner: SahabatMimpi adalah platform web edukasi gratis yang dibuat oleh
              tim {SITE_ORG_FOUNDER}. Tujuannya sederhana: membantu siswa SD, SMP, dan
              SMA di Indonesia mengenali ketertarikan diri serta mengeksplorasi beragam
              pilihan cita-cita sejak dini.
            </p>

            <section>
              <h2 className="text-xl font-bold text-[#111827] mb-2">
                Bagaimana Kuis Ini Bekerja
              </h2>
              <p className="text-base text-[#374151] leading-relaxed">
                Kuis terdiri dari 32 pertanyaan bergambar berbasis kerangka kepribadian
                MBTI (Myers-Briggs Type Indicator) yang bahasanya disesuaikan untuk anak
                dan remaja. Jawaban siswa dicocokkan dengan 12 bidang profesi untuk
                menampilkan 3 rekomendasi utama, tokoh inspiratif, penjelasan profesi,
                serta laporan PDF yang dapat diunduh.
              </p>
              <p className="text-sm text-[#4B5563] bg-[#FFF5F7] border border-[#FFE4E9] rounded-2xl p-4 mt-3 leading-relaxed">
                <strong>Catatan penting:</strong> Kuis di EduCorner dibuat sebagai media
                eksplorasi pendidikan dan bahan diskusi bersama guru atau orang tua,
                bukan alat asesmen psikologi klinis atau penentu mutlak masa depan siswa.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#111827] mb-3">
                Tim Pengembang
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {TEAM.map((member) => (
                  <li
                    key={member.name}
                    className="bg-[#FFF5F7] border border-[#FFE4E9] rounded-2xl p-4"
                  >
                    <p className="font-bold text-sm text-[#111827]">{member.name}</p>
                    <p className="text-xs text-[#4B5563] mt-1">{member.role}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#111827] mb-2">Kontak</h2>
              <p className="text-base text-[#374151] leading-relaxed">
                Untuk pertanyaan, masukan dari sekolah atau guru, maupun permintaan
                penghapusan data, hubungi kami melalui email{" "}
                <a
                  href="mailto:educorner.my.id@gmail.com"
                  className="text-[#BE123C] font-semibold underline"
                >
                  educorner.my.id@gmail.com
                </a>
                .
              </p>
            </section>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/kuis"
                className="inline-flex items-center justify-center bg-gradient-to-r from-[#E11D48] to-[#FF4D6D] hover:opacity-95 text-white font-bold px-6 py-3 rounded-xl shadow-sm text-sm transition-all"
              >
                Mulai Kuis Cita-Cita
              </Link>
              <Link
                href="/profesi"
                className="inline-flex items-center justify-center bg-white hover:bg-[#FFF5F7] text-[#111827] border border-[#FFD4E5] font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
              >
                Lihat 12 Profesi
              </Link>
              <Link
                href="/kebijakan-privasi"
                className="inline-flex items-center justify-center bg-white hover:bg-[#FFF5F7] text-[#111827] border border-[#FFD4E5] font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
              >
                Kebijakan Privasi
              </Link>
            </div>
          </article>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
