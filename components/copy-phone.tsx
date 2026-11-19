"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";
import type { Locale } from "@/content/translations";

interface CopyPhoneProps {
  phone: string;
  locale: Locale;
}

const labels: Record<Locale, { copy: string; copied: string }> = {
  ru: { copy: "Копировать", copied: "Скопировано" },
  kk: { copy: "Көшіру", copied: "Көшірілді" },
  en: { copy: "Copy", copied: "Copied" },
  tr: { copy: "Kopyala", copied: "Kopyalandı" },
};

export default function CopyPhone({ phone, locale }: CopyPhoneProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored silently if clipboard is unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cream-200/70 hover:bg-gold/20 text-espresso/80 hover:text-espresso text-[11px] font-semibold transition-colors"
      aria-label={labels[locale].copy}
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-emerald-700" />
          <span className="text-emerald-800">{labels[locale].copied}</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3 text-gold-dark" />
          <span>{labels[locale].copy}</span>
        </>
      )}
    </button>
  );
}
