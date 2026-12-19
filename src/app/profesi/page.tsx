import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import StructuredData from "@/components/StructuredData";
import { PROFESSIONS } from "@/lib/professions";
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_FULL_NAME,
  SITE_LANG,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const TITLE = "Daftar 12 Bidang Profesi & Cita-Cita Siswa";
const DESCRIPTION =
  "Jelajahi 12 bidang profesi untuk siswa SD, SMP, dan SMA: robotik, ilmuwan, arsitek, dokter, psikolog, penulis, seniman, hingga diplomat.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/profesi",
  },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/profesi`,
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
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/profesi#webpage`,
      url: `${SITE_URL}/profesi`,
      name: `${TITLE} | ${SITE_NAME}`,
      description: DESCRIPTION,
      inLanguage: SITE_LANG,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${SITE_URL}/profesi#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/profesi#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "12 Profesi",
          item: `${SITE_URL}/profesi`,
        },
      ],
    },
    {
      "@type": "ItemList",
      name: "12 Bidang Profesi EduCorner",
      numberOfItems: PROFESSIONS.length,
      itemListElement: PROFESSIONS.map((prof, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: prof.name,
        url: `${SITE_URL}/profesi/${prof.slug}`,
      })),
    },
  ],
};

export default function ProfesiIndexPage() {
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

        <SiteHeader currentPath="/profesi" />

        <main
          id="main-content"
          className="flex-1 container mx-auto max-w-[1200px] px-4 sm:px-6 md:px-8 py-10 sm:py-12"
        >
          <nav aria-label="Breadcrumb" className="text-sm text-[#555555] mb-6">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#E11D48] font-medium">
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#111827] font-semibold">
                12 Profesi
              </li>
            </ol>
          </nav>

          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#111827] mb-3 tracking-[-0.02em]">
              12 Bidang Profesi & Cita-Cita
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
              Pelajari contoh pekerjaan, mata pelajaran pendukung, tokoh inspiratif, dan
              langkah awal untuk setiap bidang profesi yang ada di kuis MBTI EduCorner.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {PROFESSIONS.map((prof) => (
              <li key={prof.slug}>
                <Link
                  href={`/profesi/${prof.slug}`}
                  className="group flex flex-col h-full bg-white/95 rounded-2xl p-6 border border-[#FCE7F3] hover:border-[#FF4D6D] shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-3xl" aria-hidden="true">
                      {prof.icon}
                    </span>
                    <span className="text-xs font-bold text-[#3F6212] bg-[#ECFCCB] border border-[#BEF264] px-2.5 py-1 rounded-full">
                      MBTI {prof.mbti}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[#111827] group-hover:text-[#BE123C] mb-2 transition-colors">
                    {prof.name}
                  </h2>
                  <p className="text-sm text-[#4B5563] leading-relaxed mb-4 flex-1">
                    {prof.summary}
                  </p>
                  <span className="text-sm font-semibold text-[#BE123C] inline-flex items-center gap-1">
                    Pelajari profil profesi <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <section
            aria-labelledby="profesi-cta-heading"
            className="max-w-3xl mx-auto mt-14 text-center bg-white/90 border border-[#FFD4E5] rounded-3xl px-6 py-8 sm:px-10 shadow-sm"
          >
            <h2
              id="profesi-cta-heading"
              className="text-2xl sm:text-3xl font-bold text-[#111827] mb-2"
            >
              Belum yakin mana yang paling cocok?
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] mb-6">
              Ikuti kuis cita-cita MBTI 32 soal gratis untuk melihat 3 rekomendasi
              profesi dengan persentase kecocokanmu.
            </p>
            <Link
              href="/kuis"
              className="inline-flex items-center justify-center bg-gradient-to-r from-[#E11D48] to-[#FF4D6D] hover:opacity-95 text-white font-bold px-8 py-4 rounded-2xl shadow-md text-base transition-all"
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
