import React from "react";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { Compass, ShieldCheck, ArrowUpRight } from "lucide-react";
import Reveal from "./reveal";

interface ReviewsProps {
  locale: Locale;
}

export default function Reviews({ locale }: ReviewsProps) {
  const t = translations[locale];

  return (
    <section className="cv-auto py-20 md:py-28 bg-[#FAF7F2] border-t border-[#29241E]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="tabular-nums text-xs font-bold text-gold tracking-widest">
            {t.reviews.sectionNum}
          </span>
          <span className="w-8 h-[1px] bg-gold/50" />
          <span className="text-xs uppercase font-bold tracking-widest text-espresso/60">
            {t.reviews.sectionTag}
          </span>
        </div>

        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-espresso uppercase leading-[1.08] mb-4">
              {t.reviews.headline}
            </h2>
            <p className="text-sm sm:text-base text-espresso/75 leading-relaxed mb-8 font-normal">
              {t.reviews.subheadline}
            </p>

            {/* Genuine Transparency Card */}
            <div className="bg-[#F5F0E7] p-6 sm:p-8 rounded-2xl border border-gold/30 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gold-dark text-xs uppercase font-bold tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-gold" />
                  <span>{t.reviews.verifiedTag}</span>
                </div>
                <p className="text-xs sm:text-sm text-espresso/80 leading-relaxed font-normal">
                  {t.reviews.notice}
                </p>
              </div>

              <a
                href={siteConfig.twoGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-espresso text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider hover:bg-gold-dark transition-colors flex-shrink-0 shadow-sm"
              >
                <Compass className="w-4 h-4 text-gold" />
                <span>{t.reviews.twoGisAction}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
