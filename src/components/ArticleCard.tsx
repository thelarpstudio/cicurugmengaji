"use client";

import Link from "next/link";
import Image from "next/image";
import { Bookmark, Clock, ArrowUpRight } from "lucide-react";
import type { Article } from "@/data/articles";
import { useApp } from "./ThemeProvider";

const TONE_MAP: Record<Article["coverTone"], string> = {
  emerald:
    "from-[#1E3F35] to-[#122620] text-[#EAE7DF]",
  sand:
    "from-[#E6DEC8] to-[#D4C7A6] text-[#181A18] dark:from-[#2B271F] dark:to-[#1F1C16] dark:text-[#EAE7DF]",
  obsidian:
    "from-[#1E2220] to-[#111312] text-[#EAE7DF]",
  clay:
    "from-[#8C5A46] to-[#633D2E] text-[#F8F6F1]",
};

export function ArticleCard({
  article,
  featured = false,
}: {
  article: Article;
  featured?: boolean;
}) {
  const { isBookmarked, toggleBookmark } = useApp();
  const saved = isBookmarked(article.slug);

  if (featured) {
    return (
      <article className="group relative overflow-hidden rounded-3xl border border-border-subtle bg-bg-elevated transition-all duration-300 hover:border-border-strong">
        <div className="grid md:grid-cols-12">
          {/* Editorial Photo Cover */}
          <Link
            href={`/artikel/${article.slug}`}
            className="relative flex min-h-64 flex-col justify-between overflow-hidden p-6 sm:p-8 md:col-span-5"
          >
            <Image
              src={article.image}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/45" />
            <div className="relative z-10 flex items-center justify-between text-[#F8F6F1]">
              <span className="rounded-full border border-white/25 bg-black/25 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] backdrop-blur-sm">
                {article.category}
              </span>
              <span className="text-xs opacity-90">Sorotan Utama</span>
            </div>
            <div className="relative z-10 my-6 text-[#F8F6F1]">
              <p className="font-serif text-2xl italic leading-snug drop-shadow-sm sm:text-3xl">
                &ldquo;{article.seoTitle}&rdquo;
              </p>
            </div>
            <div className="relative z-10 flex items-center justify-between text-xs text-[#F8F6F1]/90">
              <span>{article.publishedAt}</span>
              <span className="inline-flex items-center gap-1 font-medium">
                Baca Selengkapnya <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>

          {/* Content Summary */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-3 text-xs text-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-accent-secondary" />
                  {article.readTimeMinutes} menit baca · Ditelaah{" "}
                  {article.reviewer}
                </span>
                <button
                  type="button"
                  onClick={() => toggleBookmark(article.slug)}
                  aria-label="Simpan artikel"
                  className={`tactile-press rounded-full p-2 transition-colors ${
                    saved
                      ? "bg-accent-primary/15 text-accent-primary"
                      : "text-text-muted hover:bg-bg-surface hover:text-text-primary"
                  }`}
                >
                  <Bookmark
                    className={`h-4 w-4 ${saved ? "animate-pop-spring" : ""}`}
                    fill={saved ? "currentColor" : "none"}
                  />
                </button>
              </div>

              <Link href={`/artikel/${article.slug}`} className="block mt-3">
                <h2 className="font-serif text-2xl leading-tight tracking-tight text-text-primary transition-colors group-hover:text-accent-primary sm:text-3xl">
                  {article.title}
                </h2>
              </Link>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
              <span className="text-xs font-medium text-text-muted">
                {article.author}
              </span>
              <Link
                href={`/artikel/${article.slug}`}
                className="tactile-press inline-flex items-center gap-1.5 rounded-full bg-accent-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-primary-hover"
              >
                Baca Artikel
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-bg-elevated transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-border-strong hover:shadow-xl hover:shadow-black/5">
      <div>
        <Link
          href={`/artikel/${article.slug}`}
          className="relative block aspect-[16/10] w-full overflow-hidden bg-bg-surface"
        >
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          <span className="absolute left-3.5 top-3.5 rounded-full bg-bg-primary/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-primary backdrop-blur-sm">
            {article.category}
          </span>
        </Link>

        <div className="p-5 pb-0">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-xs text-text-muted">
              <Clock className="h-3.5 w-3.5 text-accent-secondary" />
              {article.readTimeMinutes} mnt baca
            </span>
            <button
              type="button"
              onClick={() => toggleBookmark(article.slug)}
              aria-label="Simpan artikel"
              className={`tactile-press rounded-full p-1.5 transition-colors ${
                saved
                  ? "text-accent-primary"
                  : "text-text-muted hover:bg-bg-surface hover:text-text-primary"
              }`}
            >
              <Bookmark
                className={`h-4 w-4 ${saved ? "animate-pop-spring" : ""}`}
                fill={saved ? "currentColor" : "none"}
              />
            </button>
          </div>

          <Link href={`/artikel/${article.slug}`} className="mt-2.5 block">
            <h3 className="font-serif text-xl leading-snug text-text-primary transition-colors group-hover:text-accent-primary sm:text-2xl">
              {article.title}
            </h3>
          </Link>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-text-secondary">
            {article.excerpt}
          </p>
        </div>
      </div>

      <div className="mx-5 mb-5 mt-5 flex items-center justify-between border-t border-border-subtle pt-3.5 text-xs text-text-muted">
        <span>{article.publishedAt}</span>
        <Link
          href={`/artikel/${article.slug}`}
          className="inline-flex items-center gap-1 font-semibold text-text-primary group-hover:text-accent-primary"
        >
          Baca{" "}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
