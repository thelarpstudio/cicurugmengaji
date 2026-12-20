import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, Clock } from "lucide-react";
import { ARTICLES, getArticleBySlug } from "@/data/articles";
import { DalilBlock } from "@/components/DalilBlock";
import { InlineWakafCard } from "@/components/InlineWakafCard";
import { ReadingProgress } from "@/components/ReadingProgress";
import { ArticleCard } from "@/components/ArticleCard";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/artikel/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.seoTitle,
    description: article.excerpt,
    openGraph: {
      title: article.seoTitle,
      description: article.excerpt,
      type: "article",
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: PageProps<"/artikel/[slug]">) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    author: {
      "@type": "Organization",
      name: "Cicurug Mengaji",
    },
    publisher: {
      "@type": "Organization",
      name: "Cicurug Mengaji",
    },
  };

  const faqJsonLd =
    article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />

      {/* Structured SEO Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <article className="mx-auto max-w-3xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12">
        <Link
          href="/artikel"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary transition-colors hover:text-accent-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Pustaka Artikel
        </Link>

        {/* Article Header */}
        <header className="mt-6 border-b border-border-subtle pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-accent-primary/10 px-3 py-1 font-semibold uppercase tracking-wider text-accent-primary">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-text-muted">
              <Clock className="h-3.5 w-3.5 text-accent-secondary" />
              {article.readTimeMinutes} menit baca
            </span>
            <span className="text-text-muted">· {article.publishedAt}</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl leading-[1.15] tracking-tight text-text-primary sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            {article.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-text-muted">
            <span>
              Penulis: <strong className="text-text-primary">{article.author}</strong>
            </span>
            <span>
              Ditelaah:{" "}
              <strong className="text-text-primary">{article.reviewer}</strong>
            </span>
          </div>

          <div className="relative mt-7 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface">
            <Image
              src={article.image}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>
        </header>

        {/* Intisari / Ringkasan Hukum (SEO Featured Snippet & Quick Read) */}
        <section
          aria-label="Intisari Pembahasan"
          className="mt-8 rounded-2xl border border-border-strong bg-bg-surface p-5 sm:p-6"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-accent-primary">
            <BookOpen className="h-4 w-4" />
            <span>Intisari Jawaban</span>
          </div>
          <ul className="mt-3.5 space-y-2.5">
            {article.intisari.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-text-primary sm:text-[15px]"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-secondary" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Main Reading Body */}
        <div className="mt-9 space-y-8 text-[17px] leading-[1.78] text-text-primary sm:text-[18px]">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="font-serif text-2xl leading-snug text-text-primary sm:text-3xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-text-primary/95">
                  {p}
                </p>
              ))}
              {section.dalil && <DalilBlock dalil={section.dalil} />}
            </section>
          ))}

          {/* Kesimpulan */}
          <section className="rounded-2xl border border-border-subtle bg-bg-elevated p-5 sm:p-6">
            <h2 className="font-serif text-xl text-text-primary sm:text-2xl">
              Kesimpulan
            </h2>
            <p className="mt-2 text-base leading-relaxed text-text-secondary">
              {article.kesimpulan}
            </p>
          </section>
        </div>

        {/* Empathy Peak Placement: Contextual Inline Wakaf */}
        <InlineWakafCard compact />

        {/* FAQ Section if available */}
        {article.faqs.length > 0 && (
          <section className="mt-10 space-y-4 border-t border-border-subtle pt-8">
            <h2 className="font-serif text-2xl text-text-primary">
              Pertanyaan yang Sering Diajukan
            </h2>
            <div className="space-y-3">
              {article.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-border-subtle bg-bg-surface/60 p-4 sm:p-5"
                >
                  <h3 className="text-sm font-semibold text-text-primary sm:text-base">
                    {faq.question}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Referensi / Maraji' */}
        <section className="mt-8 border-t border-border-subtle pt-6">
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-text-muted">
            Referensi &amp; Maraji&apos;
          </h3>
          <ul className="mt-2.5 list-inside list-disc space-y-1 text-xs text-text-secondary">
            {article.referensi.map((ref, idx) => (
              <li key={idx}>{ref}</li>
            ))}
          </ul>
        </section>
      </article>

      {/* Related Articles */}
      <section className="mx-auto mt-10 max-w-5xl border-t border-border-subtle px-4 pt-12 sm:px-6">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl text-text-primary sm:text-3xl">
            Baca Pembahasan Lainnya
          </h2>
          <Link
            href="/artikel"
            className="text-xs font-semibold text-accent-primary hover:underline"
          >
            Lihat Semua →
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ArticleCard key={item.slug} article={item} />
          ))}
        </div>
      </section>
    </>
  );
}
