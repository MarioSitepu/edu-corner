import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Dashboard Admin",
    template: "%s | Admin EduCorner",
  },
  description: "Panel administrasi internal EduCorner: SahabatMimpi.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function CekHasilLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
