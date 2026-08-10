export const WEDDING = {
  groom: "Nik Abdul Hakim Bin Nik Mohamed",
  bride: "Mas Farhana Binti Mohd Azali",
  hosts: "Hj. Mohd Azali Bin Setapa & Hjh. Che Gayah Bt Abd Latiff",
  date: new Date("2026-09-26T11:00:00+08:00"),
  venue: "Taman Melati Impian Multipurpose Hall",
  address: "Jln Madrasah, Gombak Setia, 53100 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Taman+Melati+Impian+Multipurpose+Hall%2C+Jln+Madrasah%2C+Gombak+Setia%2C+53100+Kuala+Lumpur",
};

export const organiserWhatsapp = process.env.NEXT_PUBLIC_ORGANISER_WHATSAPP || "60123456789";
export const whatsappUrl = `https://wa.me/${organiserWhatsapp}?text=${encodeURIComponent("Assalamualaikum, saya ingin bertanya tentang majlis Walimatulurus Nik Abdul Hakim dan Mas Farhana.")}`;

export type Attendance = "hadir" | "tidak_hadir";
