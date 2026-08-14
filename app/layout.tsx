import type { Metadata } from "next";
import { SiteMusic } from "@/components/site-music";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hakimhana.netlify.app";
const title = "Walimatulurus | Hakim & Hana";
const description = "Jemputan majlis perkahwinan Nik Abdul Hakim Bin Nik Abdul Rashid dan Mas Farhana Binti Mohd Azali pada 26 September 2026.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    title,
    description,
    url: siteUrl,
    type: "website",
    images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630, type: "image/png", alt: "Jemputan Walimatulurus Hakim dan Hana" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: `${siteUrl}/opengraph-image`, alt: "Jemputan Walimatulurus Hakim dan Hana" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ms"><head><meta property="og:image:alt" content="Jemputan Walimatulurus Hakim dan Hana" /></head><body><SiteMusic />{children}</body></html>;
}
