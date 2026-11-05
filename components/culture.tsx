"use client";

import React from "react";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { Sparkles, Gauge, Flame, Bean } from "lucide-react";

interface CultureProps {
  locale: Locale;
}

export default function Culture({ locale }: CultureProps) {
  const t = translations[locale];

  return (
    <section id="culture" className="relative py-24 md:py-36 bg-[#1B1713] text-[#FAF7F2] overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-espresso-light/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs font-bold text-gold tracking-widest">
            {t.culture.sectionNum}
          </span>
          <span className="w-8 h-[1px] bg-gold/50" />
          <span className="text-xs uppercase font-bold tracking-widest text-[#FAF7F2]/60">
            {t.culture.sectionTag}
          </span>
        </div>

        {/* Section Heading & Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase leading-[1.05]">
              {t.culture.headline}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#FAF7F2]/70 leading-relaxed font-normal">
              {t.culture.subheadline}
            </p>
          </div>
        </div>

        {/* Technical Calibration Badges: 1.10 Bar, 121°C, Specialty Sourcing */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          <div className="bg-[#241E18] p-5 sm:p-6 rounded-2xl border border-gold/20 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0">
              <Gauge className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-gold block">
                EXTRACTION PRESSURE
              </span>
              <span className="text-base sm:text-lg font-bold">1.10 bar стабильно</span>
            </div>
          </div>

          <div className="bg-[#241E18] p-5 sm:p-6 rounded-2xl border border-gold/20 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-gold block">
                BOILER STABILITY
              </span>
              <span className="text-base sm:text-lg font-bold">121°C термоконтроль</span>
            </div>
          </div>

          <div className="bg-[#241E18] p-5 sm:p-6 rounded-2xl border border-gold/20 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0">
              <Bean className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-gold block">
                ORIGIN SELECTION
              </span>
              <span className="text-base sm:text-lg font-bold">Cerrado & Ethiopia 90+</span>
            </div>
          </div>
        </div>

        {/* Curated Drinks Row: 4 Cards with Overlaid Typography */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#FAF7F2]/10">
            <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold" />
              <span>{t.culture.drinksTitle}</span>
            </h3>
            <span className="text-xs font-mono text-gold-light uppercase tracking-wider hidden sm:inline">
              NO COMPROMISES
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.culture.drinks.map((drink, index) => (
              <div
                key={drink.name}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-espresso-dark border border-[#FAF7F2]/10 shadow-xl transition-all duration-500 hover:border-gold/60 hover:-translate-y-1.5"
              >
                {/* Photo */}
                <Image
                  src={drink.image}
                  alt={drink.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />

                {/* Gradient Overlays: Deep at bottom, subtle at top for legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#110E0B] via-[#110E0B]/40 to-transparent pointer-events-none" />

                {/* Card Top Category Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className="px-2.5 py-1 rounded-md bg-black/50 backdrop-blur-md text-[10px] font-mono tracking-wider uppercase text-gold-light border border-white/10">
                    {drink.category}
                  </span>
                  <span className="text-[11px] font-mono text-white/50">
                    0{index + 1}
                  </span>
                </div>

                {/* Bottom Overlaid Information */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                  <h4 className="text-lg sm:text-xl font-bold text-white uppercase tracking-tight mb-1.5 group-hover:text-gold transition-colors">
                    {drink.name}
                  </h4>
                  <p className="text-xs text-white/80 leading-relaxed font-light">
                    {drink.notes}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#FAF7F2]/40 font-mono tracking-wide">
            {t.culture.drinksNote}
          </p>
        </div>
      </div>
    </section>
  );
}
