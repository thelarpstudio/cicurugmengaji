"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  type ArticleCategory,
} from "@/data/articles";
import { ArticleCard } from "./ArticleCard";
import { Reveal } from "./Reveal";

export function HomeFeed() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    "Semua" | ArticleCategory
  >("Semua");

  const featuredArticle = ARTICLES.find((a) => a.featured) ?? ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchesCat =
        activeCategory === "Semua" || article.category === activeCategory;
      const matchesQuery =
        q === "" ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  const showFeaturedBanner =
    query.trim() === "" && activeCategory === "Semua";

  const gridArticles = showFeaturedBanner
    ? filteredArticles.filter((a) => a.slug !== featuredArticle.slug)
    : filteredArticles;

  return (
    <section className="space-y-8">
      {/* Quick Search & Topic Pills */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari topik atau hukum Islam (mis. shalat, utang, murottal, tahfiz)..."
            className="w-full rounded-2xl border border-border-subtle bg-bg-elevated py-3.5 pl-11 pr-10 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-accent-primary focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-text-muted hover:bg-bg-surface hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          {(["Semua", ...ARTICLE_CATEGORIES] as const).map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "border-accent-primary bg-accent-primary text-white"
                    : "border-border-subtle bg-bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Essay */}
      {showFeaturedBanner && (
        <Reveal delayMs={120}>
          <ArticleCard article={featuredArticle} featured />
        </Reveal>
      )}

      {/* Curated Magazine Grid */}
      {gridArticles.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gridArticles.map((article, idx) => (
            <Reveal key={article.slug} delayMs={Math.min(idx * 80, 320)}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border-subtle bg-bg-surface p-10 text-center">
          <p className="font-serif text-2xl text-text-primary">
            Artikel belum ditemukan
          </p>
          <p className="mt-2 text-sm text-text-secondary">
            Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
          </p>
        </div>
      )}
    </section>
  );
}
