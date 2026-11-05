"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Instagram } from "@/components/icons";

interface FounderProps {
  locale: Locale;
}

export default function Founder({ locale }: FounderProps) {
  const t = translations[locale];

  return (
    <section className="relative py-20 md:py-32 bg-[#FAF7F2] border-t border-[#29241E]/10 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Header Tag */}
        <div className="flex items-center gap-3 mb-10 md:mb-16">
          <span className="font-mono text-xs font-bold text-gold tracking-widest">
            {t.founderTeaser.sectionNum}
          </span>
          <span className="w-8 h-[1px] bg-gold/50" />
          <span className="text-xs uppercase font-bold tracking-widest text-espresso/60">
            {t.founderTeaser.sectionTag}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Authentic Portrait of Founder Qazybek */}
          <div className="lg:col-span-6 relative">
            <div className="relative group max-w-lg mx-auto lg:max-w-none">
              {/* Decorative Frame Line */}
              <div className="absolute -inset-4 rounded-3xl border border-gold/20 -rotate-1 group-hover:rotate-0 transition-transform duration-700 pointer-events-none" />

              {/* Portrait Container */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-espresso-black border border-[#29241E]/10">
                <Image
                  src="/images/founder/kazybek-barista.jpg"
                  alt="Қазыбек — Шеф-бариста и основатель QAZBEK'S COFFEE"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 550px"
                />

                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent pointer-events-none" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-gold-light block">
                      FOUNDER & HEAD BARISTA
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                      {siteConfig.founder}
                    </h3>
                  </div>

                  <a
                    href={siteConfig.instagram.founder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md hover:bg-gold transition-colors text-xs font-medium text-white"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>

              {/* Floating Philosophy Card */}
              <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#F5F0E7] p-5 rounded-2xl border border-gold/30 shadow-editorial max-w-[260px]">
                <div className="flex items-center gap-2 mb-2 text-gold">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-[10px] font-mono uppercase font-bold tracking-wider">
                    PERSONAL CRAFT
                  </span>
                </div>
                <p className="text-xs text-espresso/90 font-medium leading-relaxed italic">
                  {t.founderTeaser.quote}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Founder Narrative & Authentic Story */}
          <div className="lg:col-span-6 space-y-6 lg:pl-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-espresso uppercase leading-[1.05]">
              {t.founderTeaser.headline}
            </h2>

            <p className="text-lg text-gold-dark font-medium leading-snug">
              {t.founderTeaser.subheadline}
            </p>

            <div className="space-y-4 text-espresso/80 leading-relaxed text-sm sm:text-base">
              <p>{t.founderTeaser.p1}</p>
              <p>{t.founderTeaser.p2}</p>
            </div>

            {/* Core Values Checklist */}
            <div className="pt-2 space-y-2.5 text-xs sm:text-sm font-semibold text-espresso">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Личное присутствие за барной стойкой каждый день</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Свежеобжаренное зерно категории Specialty (90+ Cup Score)</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Индивидуальное наставничество и передача живого опыта</span>
              </div>
            </div>

            {/* Call to Action Button */}
            <div className="pt-6">
              <Link
                href={`/${locale}/story`}
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-xs uppercase tracking-widest hover:bg-gold-dark transition-all duration-300 shadow-md group"
              >
                <span>{t.founderTeaser.cta}</span>
                <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
