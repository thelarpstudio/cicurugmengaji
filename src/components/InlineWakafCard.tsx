"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Copy,
  Download,
  HeartHandshake,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { WAKAF_STATS, formatRupiah } from "@/data/wakaf";

const PRESETS = [25_000, 50_000, 100_000, 250_000];

export function InlineWakafCard({
  compact = false,
  programName = "Wakaf Pembangunan Pondok Tahfiz 1.000 m²",
}: {
  compact?: boolean;
  programName?: string;
}) {
  const [selectedAmount, setSelectedAmount] = useState<number>(50_000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [showPayment, setShowPayment] = useState<boolean>(!compact);
  const [copiedRek, setCopiedRek] = useState<boolean>(false);

  const activeAmount =
    customAmount.trim() !== "" && Number(customAmount) > 0
      ? Number(customAmount)
      : selectedAmount;

  const progressPct = Math.min(
    100,
    Math.round(
      (WAKAF_STATS.collectedAmount / WAKAF_STATS.targetAmount) * 100
    )
  );

  const handleCopyRek = async () => {
    try {
      await navigator.clipboard.writeText(
        WAKAF_STATS.accountNumber.replace(/\D+/g, "")
      );
      setCopiedRek(true);
      setTimeout(() => setCopiedRek(false), 2000);
    } catch {
      // ignore
    }
  };

  const waMessage = encodeURIComponent(
    `Assalamu'alaikum Admin Cicurug Mengaji, saya ingin konfirmasi ${programName} sebesar ${formatRupiah(
      activeAmount
    )}. Mohon info atau verifikasinya. Jazakumullahu khairan.`
  );

  return (
    <section
      aria-label="Wakaf Pembangunan Pondok Tahfiz"
      className="my-10 overflow-hidden rounded-3xl border border-border-strong bg-bg-surface p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-primary/10 px-3 py-1 text-xs font-semibold text-accent-primary">
          <HeartHandshake className="h-3.5 w-3.5" />
          Amal Jariyah Cicurug
        </span>
        <span className="text-xs font-medium text-text-muted">
          Tanah 1.000 m² Terwujud · Menuju Pembangunan
        </span>
      </div>

      <h3 className="mt-4 font-serif text-2xl leading-snug text-text-primary sm:text-3xl">
        Ambil Bagian Membangun Pondok Tahfiz di Cicurug
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        Alhamdulillah, lahan wakaf seluas{" "}
        <strong className="text-text-primary">1.000 m²</strong> telah tersedia.
        Setiap kontribusi Anda menjadi pahala jariyah bagi para penghafal
        Al-Qur&apos;an dan keberlangsungan dakwah sunnah.
      </p>

      {/* Progress Bar */}
      <div className="mt-5">
        <div className="flex items-end justify-between text-xs">
          <div>
            <span className="font-semibold text-text-primary">
              {formatRupiah(WAKAF_STATS.collectedAmount)}
            </span>{" "}
            <span className="text-text-muted">
              terkumpul dari {formatRupiah(WAKAF_STATS.targetAmount)}
            </span>
          </div>
          <span className="font-semibold text-accent-secondary">
            {progressPct}%
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-bg-primary">
          <div
            className="h-full rounded-full bg-accent-primary transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Nominal Pills */}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
          Pilih Nominal Wakaf
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PRESETS.map((amount) => {
            const active =
              customAmount === "" && selectedAmount === amount;
            return (
              <button
                key={amount}
                type="button"
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount("");
                  setShowPayment(true);
                }}
                className={`tactile-press rounded-xl border px-3 py-2.5 text-sm font-semibold ${
                  active
                    ? "border-accent-primary bg-accent-primary text-white shadow-sm"
                    : "border-border-subtle bg-bg-elevated text-text-primary hover:border-border-strong"
                }`}
              >
                {formatRupiah(amount)}
              </button>
            );
          })}
        </div>

        <div className="mt-2.5">
          <input
            type="number"
            min={10000}
            step={5000}
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setShowPayment(true);
            }}
            placeholder="Atau ketik nominal lain (mis. 150000)"
            className="w-full rounded-xl border border-border-subtle bg-bg-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-none"
          />
        </div>
      </div>

      {!showPayment ? (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowPayment(true)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-primary-hover sm:w-auto"
          >
            Lanjutkan Wakaf {formatRupiah(activeAmount)}
            <ArrowRight className="h-4 w-4" />
          </button>
          <Link
            href="/wakaf"
            className="text-xs font-semibold text-accent-primary hover:underline"
          >
            Lihat Rincian &amp; Transparansi →
          </Link>
        </div>
      ) : (
        <div className="animate-editorial-in mt-6 rounded-2xl border border-border-subtle bg-bg-elevated p-4 sm:p-5">
          <div className="grid gap-5 sm:grid-cols-12 sm:items-center">
            {/* Official QRIS Yayasan */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-white p-3 text-center sm:col-span-4">
              <div className="relative aspect-[4/5] w-full max-w-[180px] overflow-hidden rounded-2xl">
                <Image
                  src="/images/qris-cicurug-mengaji.jpg"
                  alt="QRIS Resmi Cicurug Mengaji"
                  fill
                  sizes="180px"
                  className="scale-[1.03] object-cover"
                />
              </div>
              <a
                href="/images/qris-cicurug-mengaji.jpg"
                download="QRIS-Cicurug-Mengaji.jpg"
                className="tactile-press mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-[#F8F6F1] px-3 py-1 text-[11px] font-semibold text-[#181A18] hover:bg-[#EFECE4]"
              >
                <Download className="h-3 w-3" />
                Simpan QRIS
              </a>
            </div>

            {/* Transfer & WA Confirm */}
            <div className="space-y-3 sm:col-span-8">
              <div>
                <p className="text-xs text-text-muted">
                  Transfer Bank Syariah ({WAKAF_STATS.bankName})
                </p>
                <div className="mt-1 flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-bg-surface px-3.5 py-2.5">
                  <div>
                    <p className="font-mono text-base font-bold tracking-wide text-text-primary">
                      {WAKAF_STATS.accountNumber}
                    </p>
                    <p className="text-xs text-text-secondary">
                      a.n. {WAKAF_STATS.accountHolder}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyRek}
                    className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-bg-elevated px-2.5 py-1.5 text-xs font-medium text-text-primary hover:border-border-strong"
                  >
                    {copiedRek ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent-primary" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Salin
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={`https://wa.me/${WAKAF_STATS.whatsappConfirm}?text=${waMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-press inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent-primary px-4 py-2.5 text-xs font-semibold text-white hover:bg-accent-primary-hover sm:flex-none"
                >
                  <MessageCircle className="h-4 w-4" />
                  Konfirmasi Wakaf ({formatRupiah(activeAmount)})
                </a>
                {compact && (
                  <Link
                    href="/wakaf"
                    className="text-xs font-semibold text-text-secondary hover:text-accent-primary"
                  >
                    Laporan Transparansi →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
