"use client";

import { useMemo, useState } from "react";
import { Bookmark, Search, X } from "lucide-react";
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  type ArticleCategory,
} from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { useApp } from "@/components/ThemeProvider";

export default function ArtikelArchivePage() {
  const { bookmarks } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<
    "Semua" | "Tersimpan" | ArticleCategory
  >("Semua");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      const matchesCat =
        category === "Semua"
          ? true
          : category === "Tersimpan"
          ? bookmarks.includes(a.slug)
          : a.category === category;
      const matchesQ =
        q === "" ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.intisari.some((i) => i.toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
  }, [query, category, bookmarks]);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-primary">
          Pustaka Ilmu &amp; Tanya Jawab
        </p>
        <h1 className="mt-2 font-serif text-4xl leading-tight text-text-primary sm:text-5xl">
          Artikel Dakwah Sunnah
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
          Kumpulan pembahasan fiqih harian, aqidah, adab, serta kabar terbaru
          pembangunan Pondok Tahfiz Cicurug. Setiap artikel dilengkapi dalil
          Al-Qur&apos;an dan As-Sunnah yang shahih.
        </p>
      </header>

      {/* Search & Filters */}
      <div className="mt-8 space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari artikel atau hukum Islam..."
            className="w-full rounded-2xl border border-border-subtle bg-bg-elevated py-3.5 pl-11 pr-10 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-text-muted hover:bg-bg-surface"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          {(["Semua", ...ARTICLE_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                category === cat
                  ? "border-accent-primary bg-accent-primary text-white"
                  : "border-border-subtle bg-bg-surface text-text-secondary hover:border-border-strong"
              }`}
            >
              {cat}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setCategory("Tersimpan")}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
              category === "Tersimpan"
                ? "border-accent-secondary bg-accent-secondary text-white"
                : "border-border-subtle bg-bg-surface text-text-secondary hover:border-border-strong"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Tersimpan ({bookmarks.length})
          </button>
        </div>
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-border-subtle bg-bg-surface p-10 text-center">
          <p className="font-serif text-2xl text-text-primary">
            {category === "Tersimpan"
              ? "Belum ada artikel tersimpan"
              : "Tidak ada artikel yang cocok"}
          </p>
          <p className="mt-2 text-sm text-text-secondary">
            {category === "Tersimpan"
              ? "Tekan ikon bookmark pada artikel mana saja untuk menyimpannya agar mudah dibaca ulang."
              : "Coba ubah kata kunci pencarian atau pilih kategori lain."}
          </p>
        </div>
      )}
    </div>
  );
}
