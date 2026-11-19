import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { Compass, Sparkles, ArrowUpRight } from "lucide-react";

interface HeroProps {
  locale: Locale;
}

export default function Hero({ locale }: HeroProps) {
  const t = translations[locale];

  return (
    <section className="relative bg-[#F5F0E7] pt-20 pb-10 sm:pt-24 sm:pb-14 md:pt-32 md:pb-20 lg:min-h-[92vh] lg:flex lg:items-center overflow-hidden">
      {/* Subtle Warm Radial Glow (Zero GPU blur cost) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 80% 40%, rgba(167, 134, 80, 0.14), transparent 55%)",
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 md:gap-10 lg:gap-14 items-center">
          {/* Text Column: Clean, balanced hierarchy on both phone and desktop */}
          <div className="md:col-span-7 flex flex-col justify-center space-y-4 sm:space-y-6">
            <h1 className="font-extrabold tracking-tight text-espresso uppercase leading-[0.98] text-[2.2rem] sm:text-[3.25rem] md:text-[3.75rem] lg:text-[4.75rem]">
              <span className="block text-espresso">
                {t.hero.headlinePart1}
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-espresso via-espresso to-gold-dark">
                {t.hero.headlinePart2}
              </span>
            </h1>

            <p className="text-[14px] sm:text-base lg:text-lg text-espresso/80 leading-relaxed max-w-xl font-normal">
              {t.hero.supporting}
            </p>

            {/* Mobile-only Full-Width Hero Photo (sits cleanly between text and buttons!) */}
            <div className="md:hidden pt-1">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#FAF7F2] shadow-xl bg-[#E5DDD0]">
                <Image
                  src="/images/hero/hero-latte-art.jpg"
                  alt="QAZBEK'S COFFEE — Латте-арт"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 92vw, 440px"
                  priority
                  quality={82}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/15 to-black/20 pointer-events-none" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 border border-white/15">
                    <Sparkles className="w-3 h-3 text-gold-light" />
                    <span className="font-semibold text-[11px]">
                      {t.common.founderName}
                    </span>
                  </div>
                  <span className="tabular-nums font-semibold text-[11px] text-white/90 bg-black/40 px-2.5 py-1 rounded-full">
                    {siteConfig.openingHours.daily}
                  </span>
                </div>

                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                  <p className="text-[10px] uppercase tracking-wider text-gold-light font-semibold">
                    {t.hero.hoursTag}
                  </p>
                  <p className="text-xs font-bold mt-0.5 leading-snug">
                    {t.common.openDaily} · {t.common.dailyShort}
                  </p>
                </div>
              </div>
            </div>

            {/* Craft Note */}
            <p className="text-xs sm:text-sm font-semibold text-gold-dark flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
              <span>{t.hero.craftNote}</span>
            </p>

            {/* Symmetrical Side-by-Side Buttons on Mobile, Inline on Desktop */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1">
              <a
                href={siteConfig.twoGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 py-3.5 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-[11px] sm:text-xs uppercase tracking-wider hover:bg-gold-dark transition-colors duration-300 shadow-md group"
              >
                <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold flex-shrink-0 group-hover:rotate-45 transition-transform duration-300" />
                <span className="truncate">{t.hero.ctaRoute}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gold/80 hidden sm:inline flex-shrink-0" />
              </a>

              <Link
                href={`/${locale}/story`}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 py-3.5 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 text-espresso font-semibold text-[11px] sm:text-xs uppercase tracking-wider hover:border-gold hover:text-gold transition-colors"
              >
                <span className="truncate">{t.hero.ctaStory}</span>
              </Link>
            </div>
          </div>

          {/* Desktop Photo Column: Clean Symmetrical Portrait Card */}
          <div className="hidden md:block md:col-span-5">
            <div className="relative group max-w-[440px] ml-auto">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl border border-gold/25 pointer-events-none transition-transform duration-500 group-hover:scale-[1.01]"
              />

              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#FAF7F2] shadow-2xl bg-[#E5DDD0]">
                <Image
                  src="/images/hero/hero-latte-art.jpg"
                  alt="QAZBEK'S COFFEE — Латте-арт"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 40vw, 440px"
                  priority
                  quality={82}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-black/20 pointer-events-none" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 border border-white/15">
                    <Sparkles className="w-3.5 h-3.5 text-gold-light" />
                    <span className="font-semibold tracking-wide text-[11px]">
                      {t.common.founderName}
                    </span>
                  </div>
                  <span className="tabular-nums font-semibold text-[11px] text-white/90 bg-black/40 px-2.5 py-1 rounded-full">
                    {siteConfig.openingHours.daily}
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-[11px] uppercase tracking-wider text-gold-light font-semibold">
                    {t.hero.hoursTag}
                  </p>
                  <p className="text-sm font-bold mt-0.5 leading-snug">
                    {t.common.openDaily} · {t.common.dailyShort}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
