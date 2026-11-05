"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { Compass, Sparkles, ArrowUpRight, Clock } from "lucide-react";

interface HeroProps {
  locale: Locale;
}

export default function Hero({ locale }: HeroProps) {
  const t = translations[locale];

  return (
    <section className="relative min-h-[90vh] md:min-h-screen bg-[#F5F0E7] flex flex-col justify-between pt-28 md:pt-36 pb-12 md:pb-16 overflow-hidden">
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
        {/* Top Badges & Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-gold/30 shadow-sm text-[11px] font-bold uppercase tracking-widest text-espresso">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span>{t.hero.badge}</span>
            <span className="text-espresso/30">/</span>
            <span className="text-gold font-mono">EST. 2024</span>
          </div>

          {/* Live Café Status */}
          <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/5 border border-emerald-800/20 text-emerald-800 text-[11px] font-semibold tracking-wider">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t.hero.statusOpen}</span>
          </div>
        </div>

        {/* Central Layered Masterpiece: Giant Typography + Overlapping Atelier Photo */}
        <div className="relative my-auto py-4 md:py-8">
          {/* Layer 1: Giant Display Typography (Background of composition) */}
          <div className="select-none pointer-events-none">
            <h1 className="font-sans font-black tracking-tighter text-espresso uppercase leading-[0.88] text-[15vw] sm:text-[13vw] md:text-[10.5vw] lg:text-[8.5rem] opacity-90 transition-all">
              <span className="block text-espresso/90">
                {t.hero.headlinePart1}
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-espresso via-espresso to-gold-dark/80">
                {t.hero.headlinePart2}
              </span>
            </h1>
          </div>

          {/* Layer 2: Overlapping Real Photo of Pegasus Latte Art */}
          <div className="relative mt-[-8vw] sm:mt-[-10vw] md:mt-0 md:absolute md:top-1/2 md:right-4 lg:right-12 md:-translate-y-1/2 w-full max-w-[320px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[460px] mx-auto md:mx-0 z-20">
            <div className="relative group">
              {/* Outer Golden Ambient Glow */}
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-gold/30 via-gold/10 to-transparent blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* Photo Card */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#FAF7F2] shadow-2xl bg-espresso-black transition-transform duration-700 group-hover:scale-[1.01]">
                <Image
                  src="/images/hero/hero-latte-art.jpg"
                  alt="QAZBEK'S COFFEE — Silk Pegasus Latte Art"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 90vw, 460px"
                  priority
                />

                {/* Subtle Vignette & Bottom Editorial Badge */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-black/10 pointer-events-none" />
                
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-gold-light" />
                    <span className="font-semibold tracking-wider uppercase text-[11px]">
                      {t.common.founderName} · Master Barista
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-white/70">
                    № 01/24
                  </span>
                </div>
              </div>

              {/* Floating Floating Architectural Stamp Card */}
              <div className="hidden sm:flex absolute -bottom-5 -left-6 z-30 bg-[#FAF7F2]/95 backdrop-blur-md px-4 py-3 rounded-xl border border-gold/30 shadow-editorial items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center text-gold font-bold text-xs">
                  8:00
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-espresso/60">
                    DAILY CRAFT
                  </span>
                  <span className="text-xs font-semibold text-espresso">
                    22:00 Демалыссыз
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Supporting Info & Interactive Call to Action Buttons */}
        <div className="mt-8 md:mt-12 pt-6 border-t border-[#29241E]/10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          {/* Supporting Manifesto text */}
          <div className="md:col-span-6 lg:col-span-5 space-y-2">
            <p className="text-base sm:text-lg text-espresso/80 leading-relaxed font-normal">
              {t.hero.supporting}
            </p>
            <p className="text-xs tracking-wider uppercase font-semibold text-gold-dark flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              {t.hero.craftNote}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="md:col-span-6 lg:col-span-7 flex flex-wrap items-center justify-start md:justify-end gap-3 sm:gap-4">
            <a
              href={siteConfig.twoGisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-xs uppercase tracking-widest hover:bg-gold-dark transition-all duration-300 shadow-md group"
            >
              <Compass className="w-4 h-4 text-gold group-hover:rotate-45 transition-transform" />
              <span>{t.hero.ctaRoute}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gold/80" />
            </a>

            <Link
              href={`/${locale}/story`}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 text-espresso font-semibold text-xs uppercase tracking-widest hover:border-gold hover:text-gold transition-colors"
            >
              <span>{t.hero.ctaStory}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
