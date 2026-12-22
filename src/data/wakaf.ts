export interface WakafPhase {
  step: number;
  title: string;
  subtitle: string;
  status: "done" | "active" | "upcoming";
}

export interface WakafUpdate {
  date: string;
  title: string;
  description: string;
  tag: string;
}

export interface WakafProgram {
  id: string;
  name: string;
  description: string;
  suggestedAmounts: number[];
}

export const WAKAF_STATS = {
  landSizeSqm: 1000,
  targetAmount: 650_000_000,
  collectedAmount: 148_500_000,
  muhsininCount: 214,
  bankName: "Bank Syariah Indonesia (BSI)",
  accountNumber: "7136-3076-86",
  accountHolder: "YAYASAN CAHAYA SUNNAH DARUT TAQWA",
  whatsappConfirm: "6281200000000",
};

export const WAKAF_PHASES: WakafPhase[] = [
  {
    step: 1,
    title: "Pembebasan Lahan 1.000 m²",
    subtitle: "Alhamdulillah telah terwujud & berstatus wakaf.",
    status: "done",
  },
  {
    step: 2,
    title: "Pematangan & Pagar Lahan",
    subtitle: "Cut & fill, perataan kontur tanah, dan batas pagar keliling.",
    status: "active",
  },
  {
    step: 3,
    title: "Pondasi & Struktur Utama",
    subtitle: "Pengecoran pondasi dan rangka bangunan 2 lantai.",
    status: "upcoming",
  },
  {
    step: 4,
    title: "Ruang Tahfiz & Asrama Santri",
    subtitle: "Finishing kelas Al-Qur'an, mihrab, dan sanitasi santri.",
    status: "upcoming",
  },
];

export const WAKAF_PROGRAMS: WakafProgram[] = [
  {
    id: "pembangunan-pondok",
    name: "Wakaf Pembangunan Pondok Tahfiz",
    description:
      "Dana dialokasikan langsung untuk pematangan lahan 1.000 m², material semen, besi, dan konstruksi gedung tahfiz.",
    suggestedAmounts: [50_000, 100_000, 250_000, 500_000],
  },
  {
    id: "wakaf-material",
    name: "Patungan Semen & Bata (1 Sak = Rp 65rb)",
    description:
      "Program ringan untuk memudahkan siapa saja ikut menanam batu bata pembangunan rumah penghafal Al-Qur'an.",
    suggestedAmounts: [65_000, 130_000, 325_000, 650_000],
  },
  {
    id: "operasional-dakwah",
    name: "Infaq Operasional Kajian & Media",
    description:
      "Mendukung penyelenggaraan kajian rutin di Cicurug, perlengkapan audio, dan penyebaran artikel dakwah sunnah.",
    suggestedAmounts: [25_000, 50_000, 100_000, 200_000],
  },
];

export const WAKAF_UPDATES: WakafUpdate[] = [
  {
    date: "16 Des 2026",
    title: "Pengukuran Ulang & Pemetaan Kontur Tanah 1.000 m²",
    description:
      "Tim teknis telah menyelesaikan pengukuran elevasi lahan untuk menentukan titik drainase dan pondasi bangunan utama Pondok Tahfiz.",
    tag: "Lapangan",
  },
  {
    date: "04 Des 2026",
    title: "Pelunasan & Serah Terima Lahan Wakaf Seluas 1.000 m²",
    description:
      "Alhamdulillah, dari target awal 100 m², Allah mudahkan terwujudnya lahan seluas 1.000 m² di Cicurug, Kabupaten Sukabumi.",
    tag: "Milestone",
  },
  {
    date: "20 Nov 2026",
    title: "Rapat Dewan Pembina & Persiapan Legalitas Pembangunan",
    description:
      "Penyusunan RAB tahap pertama untuk pemagaran keliling dan ruang belajar tahfiz perintis.",
    tag: "Laporan",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
