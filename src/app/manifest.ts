import type { MetadataRoute } from "next";
import { SITE_FULL_NAME, SITE_LANG, SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_FULL_NAME} - Kuis Cita-Cita Siswa Indonesia`,
    short_name: SITE_NAME,
    description:
      "Platform interaktif untuk membantu siswa SD, SMP, dan SMA menemukan cita-cita dan profesi impian melalui kuis MBTI 32 soal gratis.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#FFF5F7",
    theme_color: "#FF4D6D",
    categories: ["education"],
    lang: SITE_LANG,
    dir: "ltr",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    screenshots: [
      {
        src: "/og-image.png",
        sizes: "1200x630",
        type: "image/png",
        form_factor: "wide",
        label: "EduCorner: SahabatMimpi - Kuis Cita-Cita Siswa",
      },
    ],
    related_applications: [],
    prefer_related_applications: false,
  };
}
