import type { Metadata } from "next";
import { RsvpPage } from "@/components/rsvp-page";

export const metadata: Metadata = {
  title: "Sahkan Kehadiran | Hakim & Farhana",
  description: "Sahkan kehadiran ke majlis Walimatulurus Nik Abdul Hakim dan Mas Farhana.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <RsvpPage />;
}
