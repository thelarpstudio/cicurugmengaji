"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CheckCircle2,
  Clock3,
  Circle,
  LandPlot,
  Users,
  ShieldCheck,
} from "lucide-react";
import {
  WAKAF_PHASES,
  WAKAF_PROGRAMS,
  WAKAF_STATS,
  WAKAF_UPDATES,
  formatRupiah,
} from "@/data/wakaf";
import { InlineWakafCard } from "@/components/InlineWakafCard";

export default function WakafPage() {
  const [selectedProgramId, setSelectedProgramId] = useState(
    WAKAF_PROGRAMS[0].id
  );
  const activeProgram =
    WAKAF_PROGRAMS.find((p) => p.id === selectedProgramId) ?? WAKAF_PROGRAMS[0];

  return (
    <div className="mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14">
      {/* Header */}
      <header className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg-surface px-3.5 py-1 text-xs font-semibold text-accent-primary">
          <ShieldCheck className="h-3.5 w-3.5" />
          Transparansi Wakaf Cicurug Mengaji
        </span>
        <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-text-primary sm:text-5xl">
          Membangun Pondok Tahfiz Al-Qur&apos;an di Atas Tanah{" "}
          <span className="italic text-accent-primary">1.000 m²</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-text-secondary">
          Semula kami hanya berharap mendapatkan lahan 100 m². Atas pertolongan
          Allah dan kebaikan para muhsinin, kini telah terwujud lahan wakaf
          seluas <strong>1.000 m²</strong> di Cicurug, Sukabumi. Mari lanjutkan
          langkah berikutnya bersama-sama.
        </p>
      </header>

      {/* Atmospheric Land Visual */}
      <div className="relative mt-8 aspect-[16/7] w-full overflow-hidden rounded-3xl border border-border-subtle bg-bg-surface">
        <Image
          src="/images/wakaf-lahan.jpg"
          alt="Ilustrasi Lahan Wakaf 1.000 m² Pondok Tahfiz Cicurug"
          fill
          sizes="(max-width: 768px) 100vw, 1024px"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-[#F8F6F1] sm:bottom-6 sm:left-7 sm:right-7">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-85">
              Lokasi Proyek
            </p>
            <p className="font-serif text-xl sm:text-2xl">
              Lahan Wakaf 1.000 m² · Cicurug, Sukabumi
            </p>
          </div>
          <span className="rounded-full border border-white/30 bg-black/30 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            Tahap 2: Pematangan Lahan
          </span>
        </div>
      </div>

      {/* Key Metrics */}
      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border-subtle bg-bg-elevated p-5">
          <LandPlot className="h-5 w-5 text-accent-secondary" />
          <p className="mt-3 font-serif text-3xl text-text-primary">
            {WAKAF_STATS.landSizeSqm.toLocaleString("id-ID")} m²
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Lahan Wakaf Terwujud (Status: Siap Bangun)
          </p>
        </div>

        <div className="rounded-2xl border border-border-subtle bg-bg-elevated p-5">
          <Users className="h-5 w-5 text-accent-primary" />
          <p className="mt-3 font-serif text-3xl text-text-primary">
            {WAKAF_STATS.muhsininCount}+
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Muhsinin yang Sudah Berpartisipasi
          </p>
        </div>

        <div className="rounded-2xl border border-border-subtle bg-bg-elevated p-5">
          <CheckCircle2 className="h-5 w-5 text-accent-primary" />
          <p className="mt-3 font-serif text-3xl text-text-primary">
            {formatRupiah(WAKAF_STATS.collectedAmount)}
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Dana Pembangunan Terkumpul Sementara
          </p>
        </div>
      </section>

      {/* Program Selector */}
      <section className="mt-10">
        <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
          1. Pilih Program Kebaikan
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {WAKAF_PROGRAMS.map((program) => {
            const active = program.id === selectedProgramId;
            return (
              <button
                key={program.id}
                type="button"
                onClick={() => setSelectedProgramId(program.id)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? "border-accent-primary bg-accent-primary/10"
                    : "border-border-subtle bg-bg-elevated hover:border-border-strong"
                }`}
              >
                <p className="text-sm font-semibold text-text-primary">
                  {program.name}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                  {program.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Payment Widget */}
      <InlineWakafCard programName={activeProgram.name} />

      {/* 4-Phase Roadmap & Field Updates */}
      <section className="mt-14 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-6">
          <h2 className="font-serif text-2xl text-text-primary sm:text-3xl">
            Tahapan Pembangunan
          </h2>
          <p className="mt-1 text-xs text-text-muted">
            Progres bertahap agar transparan dan terukur.
          </p>

          <div className="mt-6 space-y-5">
            {WAKAF_PHASES.map((phase) => (
              <div
                key={phase.step}
                className="flex items-start gap-3.5 rounded-2xl border border-border-subtle bg-bg-elevated p-4"
              >
                {phase.status === "done" ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                ) : phase.status === "active" ? (
                  <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-accent-secondary" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-text-muted" />
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                      Tahap {phase.step}
                    </span>
                    {phase.status === "done" && (
                      <span className="rounded-full bg-accent-primary/15 px-2 py-0.5 text-[10px] font-semibold text-accent-primary">
                        Selesai
                      </span>
                    )}
                    {phase.status === "active" && (
                      <span className="rounded-full bg-accent-secondary/20 px-2 py-0.5 text-[10px] font-semibold text-accent-secondary">
                        Berjalan
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-text-primary">
                    {phase.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">
                    {phase.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-6">
          <h2 className="font-serif text-2xl text-text-primary sm:text-3xl">
            Catatan Lapangan Terbaru
          </h2>
          <p className="mt-1 text-xs text-text-muted">
            Dokumentasi perkembangan proyek dari lokasi di Cicurug.
          </p>

          <div className="mt-6 space-y-4">
            {WAKAF_UPDATES.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border-subtle bg-bg-surface/70 p-4 sm:p-5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-accent-secondary">
                    {item.date}
                  </span>
                  <span className="rounded-full border border-border-subtle bg-bg-elevated px-2.5 py-0.5 text-[11px] font-medium text-text-secondary">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-2 text-sm font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
