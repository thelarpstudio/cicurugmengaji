"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { DalilItem } from "@/data/articles";

export function DalilBlock({ dalil }: { dalil: DalilItem }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `${dalil.arab}\n\n"${dalil.terjemah}"\n(${dalil.sumber} — Cicurug Mengaji)`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <blockquote className="my-7 rounded-2xl border border-border-subtle border-l-4 border-l-accent-secondary bg-bg-surface/80 p-5 sm:p-6">
      <p className="font-arabic-dalil text-right text-2xl text-text-primary sm:text-[28px]">
        {dalil.arab}
      </p>
      <p className="mt-4 text-sm italic leading-relaxed text-text-secondary sm:text-base">
        &ldquo;{dalil.terjemah}&rdquo;
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3">
        <cite className="not-italic text-xs font-semibold text-accent-primary">
          {dalil.sumber}
        </cite>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-elevated px-3 py-1 text-[11px] font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-accent-primary" />
              Dalil Disalin
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              Salin Dalil
            </>
          )}
        </button>
      </div>
    </blockquote>
  );
}
