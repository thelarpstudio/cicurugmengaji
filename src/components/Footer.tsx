import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border-subtle bg-bg-surface/60 pb-24 pt-12 md:pb-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <p className="font-serif text-2xl text-text-primary">
              Cicurug Mengaji
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-secondary">
              Media dakwah Ahlus Sunnah wal Jama&apos;ah dan gerakan wakaf
              pendidikan Al-Qur&apos;an di Cicurug, Kabupaten Sukabumi.
              Menyajikan ilmu berlandaskan Al-Qur&apos;an &amp; As-Sunnah dengan
              bahasa yang tenang dan mudah dipahami.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent-secondary" />
              <span>Cicurug, Kabupaten Sukabumi, Jawa Barat</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-text-muted">
                Media Dakwah
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-text-secondary">
                <li>
                  <Link href="/artikel" className="hover:text-accent-primary">
                    Semua Artikel
                  </Link>
                </li>
                <li>
                  <Link
                    href="/artikel?kategori=Fiqih%20Harian"
                    className="hover:text-accent-primary"
                  >
                    Fiqih Harian
                  </Link>
                </li>
                <li>
                  <Link
                    href="/artikel?kategori=Aqidah"
                    className="hover:text-accent-primary"
                  >
                    Aqidah &amp; Manhaj
                  </Link>
                </li>
                <li>
                  <Link
                    href="/artikel?kategori=Adab%20%26%20Keluarga"
                    className="hover:text-accent-primary"
                  >
                    Adab &amp; Keluarga
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-text-muted">
                Program Umat
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-text-secondary">
                <li>
                  <Link href="/wakaf" className="hover:text-accent-primary">
                    Wakaf Pondok Tahfiz
                  </Link>
                </li>
                <li>
                  <Link href="/kajian" className="hover:text-accent-primary">
                    Jadwal Kajian Rutin
                  </Link>
                </li>
                <li>
                  <Link href="/tentang" className="hover:text-accent-primary">
                    Profil &amp; Manhaj
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-text-muted">
                Saluran Resmi
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-text-secondary">
                <li>
                  <a
                    href="https://wa.me/6281200000000"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-accent-primary"
                  >
                    WhatsApp Admin <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-accent-primary"
                  >
                    Instagram <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-accent-primary"
                  >
                    YouTube Kajian <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-text-muted sm:flex-row sm:items-center">
          <p>
            © Copyright 2026, All Rights Reserved &nbsp;|&nbsp; Made with ❤️ By{" "}
            <strong className="font-semibold text-text-primary">
              Ibnu Zaki
            </strong>
          </p>
          <p className="font-serif italic text-sm text-text-secondary">
            &ldquo;Sebaik-baik kalian adalah yang belajar Al-Qur&apos;an dan
            mengajarkannya.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
