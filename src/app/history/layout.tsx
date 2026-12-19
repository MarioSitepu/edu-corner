import type { Metadata } from "next";
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_FULL_NAME,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const HISTORY_TITLE = "Riwayat Hasil Kuis Cita-Cita";
const HISTORY_DESCRIPTION =
  "Lihat kembali riwayat hasil tes cita-cita dan rekomendasi profesi yang pernah kamu selesaikan di EduCorner: SahabatMimpi.";

export const metadata: Metadata = {
  title: HISTORY_TITLE,
  description: HISTORY_DESCRIPTION,
  alternates: {
    canonical: "/history",
  },
  openGraph: {
    title: `${HISTORY_TITLE} | ${SITE_NAME}`,
    description: HISTORY_DESCRIPTION,
    url: `${SITE_URL}/history`,
    type: "website",
    locale: SITE_LOCALE,
    siteName: SITE_FULL_NAME,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: `${HISTORY_TITLE} - ${SITE_FULL_NAME}`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${HISTORY_TITLE} | ${SITE_NAME}`,
    description: HISTORY_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_PATH,
        alt: `${HISTORY_TITLE} - ${SITE_FULL_NAME}`,
      },
    ],
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
  category: "education",
};

export default function HistoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
