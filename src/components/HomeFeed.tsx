import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import { ArticleCard } from "./ArticleCard";
import { Reveal } from "./Reveal";

export function HomeFeed() {
  const featuredArticle = ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
  const curatedArticles = ARTICLES.filter(
    (a) => a.slug !== featuredArticle.slug
  ).slice(0, 3);

  return (
    <section aria-labelledby="section-artikel" className="space-y-6">
      {/* Editorial Section Header */}
      <div className="flex items-end justify-between border-b border-border-subtle pb-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-secondary">
            Pustaka Pilihan
          </p>
          <h2
            id="section-artikel"
            className="mt-1 font-serif text-2xl text-text-primary sm:text-3xl"
          >
            Artikel &amp; Tanya Jawab
          </h2>
        </div>
        <Link
          href="/artikel"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-primary transition-colors hover:text-accent-primary-hover"
        >
          Semua Artikel
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Featured Essay */}
      <Reveal delayMs={100}>
        <ArticleCard article={featuredArticle} featured />
      </Reveal>

      {/* Curated Magazine Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {curatedArticles.map((article, idx) => (
          <Reveal key={article.slug} delayMs={Math.min(idx * 80, 240)}>
            <ArticleCard article={article} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
