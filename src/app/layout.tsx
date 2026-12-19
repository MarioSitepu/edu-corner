import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_FULL_NAME,
  SITE_LOCALE,
  SITE_NAME,
  SITE_ORG_FOUNDER,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const DEFAULT_TITLE = "Kuis Cita-Cita & Minat Bakat Siswa Gratis | EduCorner";
const DEFAULT_DESCRIPTION =
  "Temukan cita-cita dan profesi impianmu lewat kuis MBTI 32 soal gratis untuk siswa SD, SMP, dan SMA. Lengkap dengan tokoh inspiratif dan unduh hasil PDF.";
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "G-4NHC90DSH0";

function buildVerification(): Metadata["verification"] | undefined {
  const google = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  const yandex = process.env.YANDEX_VERIFICATION?.trim();
  const yahoo = process.env.YAHOO_VERIFICATION?.trim();
  const bing = process.env.BING_VERIFICATION?.trim();
  const facebook = process.env.FACEBOOK_DOMAIN_VERIFICATION?.trim();

  const other: Record<string, string> = {};
  if (bing) other["msvalidate.01"] = bing;
  if (facebook) other["facebook-domain-verification"] = facebook;

  const verification: Metadata["verification"] = {};
  if (google) verification.google = google;
  if (yandex) verification.yandex = yandex;
  if (yahoo) verification.yahoo = yahoo;
  if (Object.keys(other).length > 0) verification.other = other;

  return Object.keys(verification).length > 0 ? verification : undefined;
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FF4D6D",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "kuis cita-cita",
    "tes minat bakat siswa",
    "kuis MBTI siswa",
    "rekomendasi profesi",
    "bimbingan karir siswa",
    "EduCorner",
    "SahabatMimpi",
    "KKN T31 Margo Lestari",
  ],
  authors: [{ name: SITE_ORG_FOUNDER, url: SITE_URL }],
  creator: SITE_ORG_FOUNDER,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  referrer: "strict-origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: SITE_NAME,
  },
  openGraph: {
    type: "website",
    locale: SITE_LOCALE,
    url: SITE_URL,
    siteName: SITE_FULL_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: `${SITE_FULL_NAME} - Kuis Cita-Cita dan Profesi Impian Siswa`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_PATH,
        alt: `${SITE_FULL_NAME} - Kuis Cita-Cita dan Profesi Impian Siswa`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: buildVerification(),
  category: "education",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
        {GA_MEASUREMENT_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
