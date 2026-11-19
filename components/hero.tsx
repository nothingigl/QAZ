import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { Compass, Sparkles, ArrowUpRight, ArrowDown } from "lucide-react";
import LiveStatus from "./live-status";

interface HeroProps {
  locale: Locale;
}

export default function Hero({ locale }: HeroProps) {
  const t = translations[locale];

  return (
    <section className="relative min-h-[92vh] md:min-h-screen bg-[#F5F0E7] flex flex-col justify-between pt-28 md:pt-36 pb-12 md:pb-16 overflow-hidden">
      {/* Subtle Warm Radial Glow (Zero GPU blur cost) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 78% 42%, rgba(167, 134, 80, 0.14), transparent 52%)",
        }}
      />

      {/* Delicate Architectural Background Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="max-w-[1280px] h-full mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-4 md:grid-cols-12 gap-4">
          <div className="border-r border-[#29241E]/5 h-full col-span-1 hidden sm:block" />
          <div className="border-r border-[#29241E]/5 h-full col-span-1 hidden md:block" />
          <div className="border-r border-[#29241E]/5 h-full col-span-2 hidden md:block" />
          <div className="border-r border-[#29241E]/5 h-full col-span-4" />
          <div className="border-r border-[#29241E]/5 h-full col-span-2 hidden md:block" />
          <div className="border-r border-[#29241E]/5 h-full col-span-1 hidden md:block" />
          <div className="border-r border-[#29241E]/5 h-full col-span-1 hidden sm:block" />
        </div>
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12 w-full flex-1 flex flex-col justify-between">
        {/* Top Badges & Live Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-gold/30 shadow-sm text-[11px] font-bold uppercase tracking-widest text-espresso">
            <span className="w-2 h-2 rounded-full bg-gold" />
            <span>{t.hero.badge}</span>
            <span className="text-espresso/30">/</span>
            <span className="text-gold font-semibold">{t.common.est}</span>
          </div>

          <LiveStatus locale={locale} fallbackLabel={t.hero.statusOpen} />
        </div>

        {/* Central Composition: Bold Display Typography + Unobstructed Photo Card */}
        <div className="relative my-auto py-4 md:py-8">
          {/* Layer 1: Giant Display Typography (Golos Text ExtraBold) */}
          <div className="select-none pointer-events-none">
            <h1 className="font-extrabold tracking-tight text-espresso uppercase leading-[0.94] text-[12.5vw] sm:text-[11vw] md:text-[8.8vw] lg:text-[7.2rem]">
              <span className="block text-espresso/95">
                {t.hero.headlinePart1}
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-espresso via-espresso to-gold-dark">
                {t.hero.headlinePart2}
              </span>
            </h1>
          </div>

          {/* Layer 2: Real Photo of Pegasus Latte Art (Zero overlapping widgets!) */}
          <div className="relative mt-[-4vw] sm:mt-[-6vw] md:mt-0 md:absolute md:top-1/2 md:right-2 lg:right-8 md:-translate-y-1/2 w-full max-w-[320px] sm:max-w-[360px] md:max-w-[390px] lg:max-w-[430px] mx-auto md:mx-0 z-20">
            <div className="relative group">
              {/* Subtle Decorative Hairline Frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 rounded-2xl border border-gold/25 pointer-events-none transition-transform duration-500 group-hover:scale-[1.01]"
              />

              {/* Photo Card */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#FAF7F2] shadow-2xl bg-[#E5DDD0]">
                <Image
                  src="/images/hero/hero-latte-art.jpg"
                  alt="QAZBEK'S COFFEE — Латте-арт"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 390px, 430px"
                  priority
                  quality={82}
                />

                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-black/20 pointer-events-none" />

                {/* Top Subtle Author Pill */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 border border-white/15">
                    <Sparkles className="w-3.5 h-3.5 text-gold-light" />
                    <span className="font-semibold tracking-wide text-[11px]">
                      {t.common.founderName}
                    </span>
                  </div>
                  <span className="tabular-nums font-medium text-[11px] text-white/80 bg-black/35 px-2.5 py-1 rounded-full">
                    {siteConfig.openingHours.daily}
                  </span>
                </div>

                {/* Clean Unobstructed Bottom Info */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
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

        {/* Bottom Supporting Info & Call to Action Buttons */}
        <div className="mt-8 md:mt-12 pt-6 border-t border-[#29241E]/10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          {/* Supporting Manifesto text */}
          <div className="md:col-span-6 lg:col-span-5 space-y-2.5">
            <p className="text-base sm:text-lg text-espresso/85 leading-relaxed font-normal">
              {t.hero.supporting}
            </p>
            <p className="text-sm font-semibold text-gold-dark flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
              <span>{t.hero.craftNote}</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="md:col-span-6 lg:col-span-7 flex flex-wrap items-center justify-start md:justify-end gap-3 sm:gap-4">
            <a
              href={siteConfig.twoGisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-xs uppercase tracking-wider hover:bg-gold-dark transition-colors duration-300 shadow-md group"
            >
              <Compass className="w-4 h-4 text-gold group-hover:rotate-45 transition-transform duration-300" />
              <span>{t.hero.ctaRoute}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gold/80" />
            </a>

            <Link
              href={`/${locale}/story`}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 text-espresso font-semibold text-xs uppercase tracking-wider hover:border-gold hover:text-gold transition-colors"
            >
              <span>{t.hero.ctaStory}</span>
            </Link>

            <a
              href="#founder"
              aria-label="Scroll down"
              className="hidden lg:inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#29241E]/15 text-espresso/60 hover:border-gold hover:text-gold transition-colors"
            >
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
