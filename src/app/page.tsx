import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, MapPin } from "lucide-react";
import { HomeFeed } from "@/components/HomeFeed";
import { DalilBlock } from "@/components/DalilBlock";
import { Reveal } from "@/components/Reveal";
import { KAJIAN_SCHEDULES } from "@/data/kajian";
import { WAKAF_PHASES, WAKAF_STATS, formatRupiah } from "@/data/wakaf";

export default function HomePage() {
  const progressPct = Math.min(
    100,
    Math.round(
      (WAKAF_STATS.collectedAmount / WAKAF_STATS.targetAmount) * 100
    )
  );

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      {/* Editorial Masthead */}
      <section className="pb-10 pt-10 sm:pb-14 sm:pt-16">
        <Link
          href="/wakaf"
          className="animate-editorial-in tactile-press inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-bg-surface px-3.5 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-accent-primary hover:text-text-primary"
        >
          <span className="h-2 w-2 rounded-full bg-accent-secondary animate-pulse-soft" />
          <span>
            Wakaf Pondok Tahfiz ·{" "}
            <strong className="text-text-primary">Tanah 1.000 m² Terwujud</strong>{" "}
            → Pembangunan
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-accent-primary" />
        </Link>

        <h1
          style={{ animationDelay: "90ms" }}
          className="animate-editorial-in mt-6 max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight text-text-primary sm:text-6xl"
        >
          Meniti Ilmu Sesuai Dalil,{" "}
          <span className="italic text-accent-primary">
            Mengamalkan Sunnah
          </span>{" "}
          dengan Benar.
        </h1>

        <p
          style={{ animationDelay: "180ms" }}
          className="animate-editorial-in mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg"
        >
          Media dakwah Ahlus Sunnah wal Jama&apos;ah yang tenang dan nyaman
          dibaca—menyajikan kajian ilmiah, tanya-jawab fiqih, aqidah, adab
          harian, serta gerakan wakaf untuk kemaslahatan umat.
        </p>
      </section>

      {/* Searchable Editorial Feed */}
      <HomeFeed />

      {/* Daily Dalil Sanctuary Strip */}
      <Reveal className="mt-16">
        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">
              Renungan Hari Ini
            </h2>
            <span className="text-xs text-text-muted">Shahih Muslim</span>
          </div>
          <DalilBlock
            dalil={{
              arab: "إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ",
              terjemah:
                "Apabila manusia meninggal dunia, terputuslah amalnya kecuali tiga perkara: sedekah jariyah, ilmu yang bermanfaat, atau anak shalih yang mendoakannya.",
              sumber: "HR. Muslim no. 1631, dari Abu Hurairah radhiyallahu 'anhu",
            }}
          />
        </section>
      </Reveal>

      {/* Pondok Tahfiz 1.000 m² & Kajian Overview */}
      <Reveal delayMs={80} className="mt-14">
        <div className="mb-6 flex items-end justify-between border-b border-border-subtle pb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-secondary">
              Program Umat
            </p>
            <h2 className="mt-1 font-serif text-2xl text-text-primary sm:text-3xl">
              Wakaf &amp; Majelis Ilmu
            </h2>
          </div>
          <Link
            href="/wakaf"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-primary transition-colors hover:text-accent-primary-hover"
          >
            Selengkapnya
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <section className="grid gap-6 md:grid-cols-12">
        {/* Wakaf Pondok Card */}
        <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-border-strong bg-bg-surface md:col-span-7">
          <div className="relative h-48 w-full overflow-hidden sm:h-56">
            <Image
              src="/images/wakaf-lahan.jpg"
              alt="Lahan Wakaf 1.000 m² Pondok Tahfiz Cicurug"
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-surface via-black/15 to-transparent" />
            <span className="absolute bottom-3 left-6 rounded-full bg-bg-primary/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-primary backdrop-blur-sm">
              Lahan Wakaf 1.000 m² · Cicurug
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-6 pt-3 sm:p-8 sm:pt-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-secondary">
                Gerakan Wakaf Utama
              </span>
            <h2 className="mt-2 font-serif text-3xl leading-tight text-text-primary">
              Pondok Tahfiz Al-Qur&apos;an Cicurug (1.000 m²)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              Bermula dari harapan 100 m², Allah karuniakan tanah seluas{" "}
              <strong className="text-text-primary">1.000 m²</strong>. Kini
              kita bersama-sama mewujudkan ruang belajar &amp; asrama para
              penghafal Al-Qur&apos;an.
            </p>

            {/* Mini Stepper */}
            <div className="mt-6 space-y-3">
              {WAKAF_PHASES.slice(0, 3).map((phase) => (
                <div key={phase.step} className="flex items-start gap-3">
                  {phase.status === "done" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                  ) : (
                    <Clock3
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        phase.status === "active"
                          ? "text-accent-secondary"
                          : "text-text-muted"
                      }`}
                    />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-text-primary">
                      {phase.title}
                    </p>
                    <p className="text-xs text-text-secondary">
                      {phase.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 border-t border-border-subtle pt-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-text-primary">
                {formatRupiah(WAKAF_STATS.collectedAmount)} terkumpul
              </span>
              <span className="font-semibold text-accent-secondary">
                {progressPct}% dari target
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-bg-primary">
              <div
                className="h-full rounded-full bg-accent-primary"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/wakaf"
                className="inline-flex items-center gap-2 rounded-full bg-accent-primary px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-primary-hover"
              >
                Ikut Wakaf Sekarang
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/tentang"
                className="text-xs font-semibold text-text-secondary hover:text-text-primary"
              >
                Kenali Cicurug Mengaji →
              </Link>
            </div>
          </div>
          </div>
        </div>

        {/* Jadwal Kajian Terdekat */}
        <div className="flex flex-col justify-between rounded-3xl border border-border-subtle bg-bg-elevated p-6 sm:p-8 md:col-span-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary">
              Majelis Ilmu Rutin
            </span>
            <h2 className="mt-2 font-serif text-3xl leading-tight text-text-primary">
              Jadwal Kajian Cicurug
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-text-secondary">
              Terbuka untuk umum. Hadir langsung untuk merasakan ketenangan
              duduk di taman surga.
            </p>

            <div className="mt-5 space-y-4">
              {KAJIAN_SCHEDULES.slice(0, 2).map((kajian) => (
                <div
                  key={kajian.id}
                  className="rounded-2xl border border-border-subtle bg-bg-surface/70 p-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-accent-secondary">
                    {kajian.dayTime}
                  </p>
                  <h3 className="mt-1 font-serif text-lg leading-snug text-text-primary">
                    {kajian.title}
                  </h3>
                  <p className="mt-1 text-xs text-text-secondary">
                    {kajian.ustadz}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-text-muted">
                    <MapPin className="h-3 w-3" />
                    {kajian.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <Link
              href="/kajian"
              className="tactile-press inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-strong px-4 py-2.5 text-xs font-semibold text-text-primary transition-colors hover:bg-bg-surface"
            >
              Lihat Semua Jadwal Kajian
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
        </section>
      </Reveal>
    </div>
  );
}
