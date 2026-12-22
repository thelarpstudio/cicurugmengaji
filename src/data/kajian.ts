export interface KajianSchedule {
  id: string;
  title: string;
  kitab: string;
  ustadz: string;
  dayTime: string;
  frequency: string;
  location: string;
  mapsUrl: string;
  audience: "Umum (Ikhwan & Akhwat)" | "Khusus Ikhwan" | "Khusus Akhwat";
  isLiveStreamed: boolean;
}

export const KAJIAN_SCHEDULES: KajianSchedule[] = [
  {
    id: "kajian-tauhid-ahad",
    title: "Kajian Kitab Tauhid — Memurnikan Ibadah",
    kitab: "Kitab At-Tauhid (Syaikh Muhammad bin Abdul Wahhab)",
    ustadz: "Ustadz Abu Khaira Sumarna B, S.H., M.A.",
    dayTime: "Ahad Pagi · 08.30 – 10.00 WIB",
    frequency: "Rutin Pekan ke-1 & ke-3",
    location: "Masjid Jami' Al-Hidayah, Cicurug, Sukabumi",
    mapsUrl: "https://maps.google.com/?q=Cicurug+Sukabumi",
    audience: "Umum (Ikhwan & Akhwat)",
    isLiveStreamed: true,
  },
  {
    id: "kajian-fiqih-rabu",
    title: "Fiqih Shalat & Ibadah Harian Sesuai Sunnah",
    kitab: "Sifat Shalat Nabi ﷺ (Syaikh Al-Albani)",
    ustadz: "Ustadz Abu Khaira Sumarna B, S.H., M.A.",
    dayTime: "Rabu Malam · Ba'da Maghrib – Isya",
    frequency: "Rutin Setiap Pekan",
    location: "Majelis Ilmu Cicurug Mengaji, Jl. Raya Siliwangi",
    mapsUrl: "https://maps.google.com/?q=Cicurug+Sukabumi",
    audience: "Umum (Ikhwan & Akhwat)",
    isLiveStreamed: true,
  },
  {
    id: "kajian-adab-sabtu",
    title: "Adab Penuntut Ilmu & Akhlak Generasi Muda",
    kitab: "Hilyah Thalibil 'Ilmi (Syaikh Bakr Abu Zaid)",
    ustadz: "Ustadz Abu Khaira Sumarna B, S.H., M.A.",
    dayTime: "Sabtu Sore · 16.00 – 17.30 WIB",
    frequency: "Rutin Pekan ke-2 & ke-4",
    location: "Mushalla Al-Ikhlas, Cidahu — Cicurug",
    mapsUrl: "https://maps.google.com/?q=Cicurug+Sukabumi",
    audience: "Umum (Ikhwan & Akhwat)",
    isLiveStreamed: false,
  },
];
