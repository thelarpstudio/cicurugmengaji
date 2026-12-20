import type { Metadata } from "next";
import { Calendar, MapPin, MessageCircle, Radio, Users } from "lucide-react";
import { KAJIAN_SCHEDULES } from "@/data/kajian";
import { WAKAF_STATS } from "@/data/wakaf";

export const metadata: Metadata = {
  title: "Jadwal Kajian Sunnah Cicurug",
  description:
    "Informasi jadwal kajian Islam ilmiah Ahlus Sunnah wal Jama'ah rutin di Cicurug, Kabupaten Sukabumi.",
};

export default function KajianPage() {
  const tanyaWa = encodeURIComponent(
    "Assalamu'alaikum Admin Cicurug Mengaji, saya ingin bertanya terkait jadwal kajian atau menitipkan pertanyaan untuk Ustadz."
  );

  return (
    <div className="mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-primary">
          Majelis Ilmu Rutin
        </p>
        <h1 className="mt-2 font-serif text-4xl leading-tight text-text-primary sm:text-5xl">
          Jadwal Kajian Cicurug &amp; Sekitarnya
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
          Terbuka untuk umum (ikhwan &amp; akhwat) secara gratis. Mari duduk
          bersama mempelajari kitab para ulama dengan penjelasan yang santun
          dan terstruktur.
        </p>
      </header>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {KAJIAN_SCHEDULES.map((kajian) => (
          <article
            key={kajian.id}
            className="flex flex-col justify-between rounded-3xl border border-border-subtle bg-bg-elevated p-6 transition-all hover:border-border-strong"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-bg-surface px-3 py-1 text-[11px] font-semibold text-accent-secondary">
                  {kajian.frequency}
                </span>
                {kajian.isLiveStreamed && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-accent-primary">
                    <Radio className="h-3.5 w-3.5" />
                    Live Audio/Video
                  </span>
                )}
              </div>

              <h2 className="mt-4 font-serif text-2xl leading-snug text-text-primary">
                {kajian.title}
              </h2>
              <p className="mt-2 text-xs font-medium text-text-secondary">
                Pembahasan: {kajian.kitab}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-border-subtle pt-4 text-xs text-text-secondary">
                <p className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 shrink-0 text-accent-primary" />
                  <span className="font-semibold text-text-primary">
                    {kajian.dayTime}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Users className="h-4 w-4 shrink-0 text-accent-primary" />
                  <span>
                    {kajian.ustadz} · {kajian.audience}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" />
                  <span>{kajian.location}</span>
                </p>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={kajian.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-bg-surface px-4 py-2.5 text-xs font-semibold text-text-primary transition-colors hover:bg-accent-primary hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5" />
                Buka Lokasi di Google Maps
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* CTA Tanya Admin / Titip Pertanyaan */}
      <section className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-border-strong bg-bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="max-w-xl">
          <h2 className="font-serif text-2xl text-text-primary sm:text-3xl">
            Ingin Bertanya Seputar Kajian atau Konsultasi Agama?
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Silakan hubungi admin kajian kami untuk informasi rute lokasi,
            grup WhatsApp jamaah, atau menitipkan pertanyaan untuk ustadz.
          </p>
        </div>
        <a
          href={`https://wa.me/${WAKAF_STATS.whatsappConfirm}?text=${tanyaWa}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent-primary px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-accent-primary-hover"
        >
          <MessageCircle className="h-4 w-4" />
          Hubungi Admin Kajian
        </a>
      </section>
    </div>
  );
}
