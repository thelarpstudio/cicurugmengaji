import type { Metadata, Viewport } from "next";
import { Amiri, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-amiri",
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F6F1" },
    { media: "(prefers-color-scheme: dark)", color: "#101211" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://cicurugmengaji.id"),
  title: {
    default: "Cicurug Mengaji — Media Dakwah Sunnah & Wakaf Umat",
    template: "%s | Cicurug Mengaji",
  },
  description:
    "Media dakwah Ahlus Sunnah wal Jama'ah berlandaskan Al-Qur'an dan As-Sunnah, jadwal kajian rutin Cicurug Sukabumi, serta gerakan wakaf untuk kemaslahatan umat.",
  keywords: [
    "Cicurug Mengaji",
    "Kajian Sunnah Cicurug",
    "Kajian Sunnah Sukabumi",
    "Media Dakwah Sunnah",
    "Tanya Jawab Islam",
    "Wakaf Pondok Tahfiz Cicurug",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Cicurug Mengaji",
    title: "Cicurug Mengaji — Media Dakwah Sunnah & Wakaf Pondok Tahfiz",
    description:
      "Belajar Islam sesuai dalil yang shahih dengan nyaman, dan ambil bagian dalam pembangunan Pondok Tahfiz 1.000 m² di Cicurug.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${newsreader.variable} ${amiri.variable} h-full antialiased`}
    >
      <body className="editorial-grain min-h-full flex flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
