import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import StructuredData from "@/components/StructuredData";
import {
  getProfessionBySlug,
  getRelatedProfessions,
  PROFESSIONS,
} from "@/lib/professions";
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

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROFESSIONS.map((prof) => ({ slug: prof.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const prof = getProfessionBySlug(slug);
  if (!prof) return {};

  const title = `${prof.shortTitle} (${prof.mbti})`;
  const description = `Kenali cita-cita ${prof.name}: contoh pekerjaan, mata pelajaran pendukung (${prof.subjects.join(", ")}), tokoh inspiratif, dan langkah awal untuk siswa.`;
  const url = `${SITE_URL}/profesi/${prof.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: `/profesi/${prof.slug}`,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      type: "article",
      locale: SITE_LOCALE,
      siteName: SITE_FULL_NAME,
      images: [
        {
          url: OG_IMAGE_PATH,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: `${prof.name} - ${SITE_FULL_NAME}`,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [
        {
          url: OG_IMAGE_PATH,
          alt: `${prof.name} - ${SITE_FULL_NAME}`,
        },
      ],
    },
  };
}

export default async function ProfessionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const prof = getProfessionBySlug(slug);
  if (!prof) notFound();

  const related = getRelatedProfessions(prof, 3);
  const pageUrl = `${SITE_URL}/profesi/${prof.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${prof.shortTitle} (${prof.mbti}) | ${SITE_NAME}`,
        description: prof.summary,
        inLanguage: SITE_LANG,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        dateModified: "2026-12-18",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "12 Profesi",
            item: `${SITE_URL}/profesi`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: prof.name,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Occupation",
        name: prof.name,
        description: prof.description,
        skills: prof.subjects.join(", "),
      },
    ],
  };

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
          className="flex-1 container mx-auto max-w-4xl px-4 sm:px-6 md:px-8 py-10 sm:py-12"
        >
          <nav aria-label="Breadcrumb" className="text-sm text-[#555555] mb-6">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#E11D48] font-medium">
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/profesi" className="hover:text-[#E11D48] font-medium">
                  12 Profesi
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#111827] font-semibold">
                {prof.name}
              </li>
            </ol>
          </nav>

          <article className="bg-white/95 rounded-3xl border border-[#FCE7F3] shadow-sm p-6 sm:p-8 md:p-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-4xl" aria-hidden="true">
                {prof.icon}
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#3F6212] bg-[#ECFCCB] border border-[#BEF264] px-3 py-1 rounded-full">
                Kecenderungan MBTI: {prof.mbti}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4 tracking-[-0.02em]">
              {prof.name}
            </h1>

            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mb-8">
              {prof.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <section className="bg-[#FFF5F7] rounded-2xl p-5 border border-[#FFE4E9]">
                <h2 className="text-lg font-bold text-[#111827] mb-3">
                  Contoh Pekerjaan
                </h2>
                <ul className="space-y-2 text-sm sm:text-base text-[#1F2937]">
                  {prof.examples.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        className="w-2 h-2 rounded-full bg-[#E11D48] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="bg-[#F7FEE7] rounded-2xl p-5 border border-[#D9F99D]">
                <h2 className="text-lg font-bold text-[#111827] mb-3">
                  Mata Pelajaran Pendukung
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {prof.subjects.map((subject) => (
                    <li
                      key={subject}
                      className="px-3.5 py-1.5 rounded-xl bg-white border border-[#BEF264] text-sm font-semibold text-[#3F6212]"
                    >
                      {subject}
                    </li>
                  ))}
                </ul>
                <p className="text-xs sm:text-sm text-[#4B5563] mt-4 leading-relaxed">
                  Tipe kepribadian ini adalah panduan eksplorasi belajar, bukan batasan
                  mutlak. Kamu tetap bisa menekuni bidang ini dengan latihan dan rasa
                  ingin tahu.
                </p>
              </section>
            </div>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-[#111827] mb-3">
                Langkah Awal untuk Siswa
              </h2>
              <ol className="space-y-2.5 text-sm sm:text-base text-[#374151]">
                {prof.firstSteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#FFE4E9] text-[#BE123C] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-[#111827] mb-4">
                Tokoh Inspiratif
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {prof.roleModels.map((tokoh) => (
                  <figure
                    key={tokoh.name}
                    className="bg-[#FFF5F7] rounded-2xl overflow-hidden border border-[#FFE4E9]"
                  >
                    <div className="relative aspect-square bg-pink-50">
                      <Image
                        src={tokoh.image}
                        alt={`Foto tokoh inspiratif ${tokoh.name}`}
                        fill
                        sizes="(max-width: 640px) 45vw, 200px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="p-2.5 text-center text-xs sm:text-sm font-semibold text-[#111827]">
                      {tokoh.name}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <div className="bg-gradient-to-r from-[#FFE4E9] via-[#FFF0F3] to-[#ECFCCB]/70 border border-[#FFD4E5] rounded-2xl p-6 text-center">
              <h2 className="text-xl font-bold text-[#111827] mb-2">
                Penasaran seberapa cocok kamu dengan {prof.name}?
              </h2>
              <p className="text-sm text-[#4B5563] mb-5">
                Cek lewat kuis cita-cita MBTI 32 soal gratis tanpa login.
              </p>
              <Link
                href="/kuis"
                className="inline-flex items-center justify-center bg-gradient-to-r from-[#E11D48] to-[#FF4D6D] hover:opacity-95 text-white font-bold px-7 py-3.5 rounded-2xl shadow-md text-sm sm:text-base transition-all"
              >
                Mulai Kuis Cita-Cita
              </Link>
            </div>
          </article>

          <section aria-labelledby="related-heading" className="mt-10">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 id="related-heading" className="text-xl font-bold text-[#111827]">
                Profesi Terkait Lainnya
              </h2>
              <Link
                href="/profesi"
                className="text-sm font-semibold text-[#BE123C] hover:underline"
              >
                Lihat semua 12 profesi
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/profesi/${item.slug}`}
                  className="bg-white/95 rounded-2xl p-5 border border-[#FCE7F3] hover:border-[#FF4D6D] shadow-sm transition-all"
                >
                  <span className="text-2xl block mb-2" aria-hidden="true">
                    {item.icon}
                  </span>
                  <h3 className="text-base font-bold text-[#111827] mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#3F6212] font-semibold">
                    MBTI {item.mbti}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
