import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookCheck, HeartHandshake, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Tentang Cicurug Mengaji",
  description:
    "Mengenal profil, manhaj, visi dakwah Ahlus Sunnah wal Jama'ah, dan gerakan Pondok Tahfiz Cicurug Mengaji.",
};

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-primary">
          Profil &amp; Manhaj
        </p>
        <h1 className="mt-2 font-serif text-4xl leading-[1.12] text-text-primary sm:text-5xl">
          Mengenal Cicurug Mengaji
        </h1>
        <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
          Cicurug Mengaji adalah wadah dakwah Islam ilmiah dan gerakan sosial
          pendidikan Al-Qur&apos;an yang berbasis di Kecamatan Cicurug,
          Kabupaten Sukabumi, Jawa Barat.
        </p>
      </header>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-3xl border border-border-subtle bg-bg-elevated p-6">
          <BookCheck className="h-6 w-6 text-accent-primary" />
          <h2 className="mt-4 font-serif text-2xl text-text-primary">
            Berlandaskan Dalil Shahih
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            Seluruh kajian dan tulisan yang kami publikasikan merujuk kepada
            Al-Qur&apos;an dan As-Sunnah yang shahih sesuai pemahaman para
            sahabat (Salafush Shalih), disampaikan dengan bahasa yang lembut,
            ilmiah, dan membumi.
          </p>
        </div>

        <div className="rounded-3xl border border-border-subtle bg-bg-elevated p-6">
          <HeartHandshake className="h-6 w-6 text-accent-secondary" />
          <h2 className="mt-4 font-serif text-2xl text-text-primary">
            Mandiri &amp; Amanah untuk Umat
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            Berawal dari majelis kecil di Cicurug, kini kami diamanahi lahan
            wakaf seluas 1.000 m² untuk membangun Pondok Tahfiz Al-Qur&apos;an
            dengan pengelolaan dana yang terbuka bagi seluruh muhsinin.
          </p>
        </div>
      </div>

      <section className="mt-10 rounded-3xl border border-border-strong bg-bg-surface p-6 sm:p-8">
        <h2 className="font-serif text-2xl text-text-primary sm:text-3xl">
          Sekretariat &amp; Lokasi Pembinaan
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          Kami mengundang Anda untuk bersilaturahmi langsung di majelis kajian
          rutin kami maupun meninjau langsung lokasi lahan wakaf Pondok Tahfiz
          di Cicurug.
        </p>
        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-text-primary">
          <MapPin className="h-4 w-4 text-accent-secondary" />
          <span>Kecamatan Cicurug, Kabupaten Sukabumi, Jawa Barat</span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/wakaf"
            className="inline-flex items-center gap-2 rounded-full bg-accent-primary px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-primary-hover"
          >
            Lihat Progres Pondok 1.000 m²
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/kajian"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg-elevated px-5 py-2.5 text-xs font-semibold text-text-primary hover:bg-bg-primary"
          >
            Cek Jadwal Kajian
          </Link>
        </div>
      </section>
    </div>
  );
}
