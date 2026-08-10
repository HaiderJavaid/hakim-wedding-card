import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hakimas.netlify.app";
const title = "Walimatulurus | Nik Abdul Hakim & Mas Farhana";
const description = "Jemputan majlis perkahwinan Nik Abdul Hakim Bin Nik Mohamed dan Mas Farhana Binti Mohd Azali pada 26 September 2026.";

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
    images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630, type: "image/png", alt: "Jemputan Walimatulurus Nik Abdul Hakim dan Mas Farhana" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: `${siteUrl}/opengraph-image`, alt: "Jemputan Walimatulurus Nik Abdul Hakim dan Mas Farhana" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ms"><body>{children}</body></html>;
}
