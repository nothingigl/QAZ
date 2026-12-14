import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { Compass, MapPin, Sparkles, ArrowUpRight, Gift } from "lucide-react";

interface HeroProps {
  locale: Locale;
}

export default function Hero({ locale }: HeroProps) {
  const t = translations[locale];

  return (
    <section className="relative bg-[#F5F0E7] pt-16 pb-10 sm:pt-20 sm:pb-14 md:pt-24 md:pb-8 md:min-h-[100svh] md:flex md:items-center overflow-hidden">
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
        {/* ================= MOBILE EDITORIAL HERO (Centered Headline + Framed Portrait, No Overlap) ================= */}
        <div className="md:hidden flex flex-col">
          <div className="min-h-[calc(100svh-8.5rem)] flex flex-col items-center justify-center gap-5 sm:gap-6 py-4">
            {/* Centered Display Headline cleanly above the photo */}
            <div className="w-full text-center">
              <h1 className="font-extrabold tracking-tight text-espresso uppercase leading-[1.03] text-[clamp(1.75rem,8.4vw,2.65rem)]">
                <span className="block text-espresso/95">
                  {t.hero.headlinePart1}
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-espresso via-espresso to-gold-dark">
                  {t.hero.headlinePart2}
                </span>
              </h1>
            </div>

            {/* Centered Framed Portrait Photo (Zero overlap with headline) */}
            <div className="relative w-[82%] max-w-[330px] mx-auto">
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-3xl border border-gold/25 pointer-events-none"
              />
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#FAF7F2] shadow-2xl bg-[#E5DDD0]">
                <Image
                  src="/images/hero/hero-latte-art.jpg"
                  alt="QAZBEK'S COFFEE — Латте-арт"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 82vw, 330px"
                  priority
                  quality={82}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-black/10 pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Sparkles className="w-3.5 h-3.5 text-gold-light flex-shrink-0" />
                    <span className="font-semibold tracking-wider uppercase text-[11px] truncate">
                      {t.common.founderName} · BARISTA
                    </span>
                  </div>
                  <span className="tabular-nums text-[10px] text-white/75 flex-shrink-0">
                    {siteConfig.openingHours.daily}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Supporting Text + Symmetrical Action Buttons */}
          <div className="mt-4 pt-6 border-t border-[#29241E]/10 space-y-4">
            <div className="space-y-2 text-center">
              <p className="text-[14px] sm:text-[15px] text-espresso/80 leading-relaxed font-normal">
                {t.hero.supporting}
              </p>
              <p className="text-xs font-semibold text-gold-dark flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                <span>{t.hero.craftNote}</span>
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href={siteConfig.promoAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold hover:brightness-105 text-espresso font-extrabold text-xs uppercase tracking-wider shadow-lg ring-1 ring-gold-dark/25 transition-all active:scale-[0.99]"
              >
                <Gift className="w-4 h-4 text-espresso flex-shrink-0" />
                <span>{t.common.promoCta}</span>
                <ArrowUpRight className="w-4 h-4 text-espresso/80 flex-shrink-0" />
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={siteConfig.twoGisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3.5 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-[11px] uppercase tracking-wider hover:bg-gold-dark transition-colors shadow-md"
                >
                  <Compass className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                  <span className="truncate">{t.hero.ctaRoute}</span>
                </a>

                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3.5 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-[11px] uppercase tracking-wider hover:bg-gold-dark transition-colors shadow-md"
                >
                  <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                  <span className="truncate">{t.hero.ctaGoogleMaps}</span>
                </a>
              </div>

              <Link
                href={`/${locale}/story`}
                className="w-full inline-flex items-center justify-center px-3.5 py-3 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 text-espresso font-semibold text-[11px] uppercase tracking-wider hover:border-gold hover:text-gold transition-colors"
              >
                <span className="truncate">{t.hero.ctaStory}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ================= DESKTOP SYMMETRICAL HERO ================= */}
        <div className="hidden md:grid md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="md:col-span-7 flex flex-col justify-center space-y-6">
            <h2
              aria-hidden="true"
              className="font-extrabold tracking-tight text-espresso uppercase leading-[0.96] md:text-[3.75rem] lg:text-[4.75rem]"
            >
              <span className="block text-espresso">
                {t.hero.headlinePart1}
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-espresso via-espresso to-gold-dark">
                {t.hero.headlinePart2}
              </span>
            </h2>

            <p className="text-base lg:text-lg text-espresso/80 leading-relaxed max-w-xl font-normal">
              {t.hero.supporting}
            </p>

            <p className="text-sm font-semibold text-gold-dark flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
              <span>{t.hero.craftNote}</span>
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={siteConfig.promoAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold hover:brightness-105 text-espresso font-extrabold text-xs uppercase tracking-wider shadow-lg ring-1 ring-gold-dark/25 transition-all duration-300 group"
              >
                <Gift className="w-4 h-4 text-espresso flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span>{t.common.promoCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-espresso/80 flex-shrink-0" />
              </a>

              <Link
                href={`/${locale}/story`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 text-espresso font-semibold text-xs uppercase tracking-wider hover:border-gold hover:text-gold transition-colors"
              >
                <span>{t.hero.ctaStory}</span>
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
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

                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-black/10 pointer-events-none" />

                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-gold-light" />
                    <span className="font-semibold tracking-wider uppercase text-xs">
                      {t.common.founderName} · BARISTA
                    </span>
                  </div>
                  <span className="tabular-nums text-xs text-white/80">
                    {siteConfig.openingHours.daily}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
