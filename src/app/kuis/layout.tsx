import type { Metadata } from "next";
import StructuredData from "@/components/StructuredData";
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

const KUIS_TITLE = "Kuis Cita-Cita Online Gratis (32 Soal MBTI)";
const KUIS_DESCRIPTION =
  "Ikuti tes dan kuis cita-cita MBTI gratis 32 soal untuk siswa SD, SMP, dan SMA. Dapatkan 3 rekomendasi profesi impian, tokoh inspiratif, dan unduh hasil PDF.";

export const metadata: Metadata = {
  title: KUIS_TITLE,
  description: KUIS_DESCRIPTION,
  keywords: [
    "kuis cita-cita online",
    "tes minat bakat gratis",
    "kuis MBTI 32 soal",
    "tes profesi siswa",
    "rekomendasi karir SD SMP SMA",
    "EduCorner",
  ],
  alternates: {
    canonical: "/kuis",
  },
  openGraph: {
    title: `${KUIS_TITLE} | ${SITE_NAME}`,
    description: KUIS_DESCRIPTION,
    url: `${SITE_URL}/kuis`,
    type: "website",
    locale: SITE_LOCALE,
    siteName: SITE_FULL_NAME,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: `${KUIS_TITLE} - ${SITE_FULL_NAME}`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${KUIS_TITLE} | ${SITE_NAME}`,
    description: KUIS_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_PATH,
        alt: `${KUIS_TITLE} - ${SITE_FULL_NAME}`,
      },
    ],
  },
  category: "education",
};

const kuisStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/kuis#webpage`,
      url: `${SITE_URL}/kuis`,
      name: `${KUIS_TITLE} | ${SITE_NAME}`,
      description: KUIS_DESCRIPTION,
      inLanguage: SITE_LANG,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${SITE_URL}/kuis#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/kuis#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Beranda",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Kuis Cita-Cita",
          item: `${SITE_URL}/kuis`,
        },
      ],
    },
    {
      "@type": "LearningResource",
      "@id": `${SITE_URL}/kuis#quiz`,
      name: KUIS_TITLE,
      description: KUIS_DESCRIPTION,
      url: `${SITE_URL}/kuis`,
      learningResourceType: "Quiz",
      educationalUse: "self assessment",
      isAccessibleForFree: true,
      inLanguage: SITE_LANG,
      timeRequired: "PT10M",
      educationalLevel: ["SD", "SMP", "SMA"],
      audience: {
        "@type": "EducationalAudience",
        educationalRole: "student",
      },
      about: {
        "@type": "Thing",
        name: "Bimbingan Karir dan Eksplorasi Cita-Cita Siswa",
      },
      provider: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_FULL_NAME,
        url: SITE_URL,
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "IDR",
      },
    },
  ],
};

export default function KuisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <StructuredData data={kuisStructuredData} />
      {children}
    </>
  );
}
