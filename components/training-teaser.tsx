import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { getWhatsAppLink } from "@/content/site";
import { MessageCircle, ArrowRight, Check, Sparkles } from "lucide-react";
import Reveal from "./reveal";

interface TrainingTeaserProps {
  locale: Locale;
}

export default function TrainingTeaser({ locale }: TrainingTeaserProps) {
  const t = translations[locale];

  return (
    <section className="cv-auto py-20 md:py-28 bg-[#EBE3D7]/60 border-t border-[#29241E]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10 md:mb-12">
          <span className="tabular-nums text-xs font-bold text-gold-dark tracking-widest">
            {t.trainingTeaser.sectionNum}
          </span>
          <span className="w-8 h-[1px] bg-gold-dark/40" />
          <span className="text-xs uppercase font-bold tracking-widest text-espresso/60">
            {t.trainingTeaser.sectionTag}
          </span>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Information & Structured Practical Highlights */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold tracking-tight text-espresso uppercase leading-[1.08]">
                {t.trainingTeaser.headline}
              </h2>

              <p className="text-base sm:text-lg text-gold-dark font-semibold leading-snug">
                {t.trainingTeaser.subheadline}
              </p>

              <p className="text-sm sm:text-base text-espresso/80 leading-relaxed font-normal">
                {t.trainingTeaser.p1}
              </p>

              {/* Clean 2x2 Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {t.trainingTeaser.highlights.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAF7F2]/90 border border-[#29241E]/8 shadow-sm"
                  >
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 text-gold-dark">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-espresso/90 leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3.5">
                <a
                  href={getWhatsAppLink(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-[#25D366] text-white font-semibold text-xs uppercase tracking-wider hover:brightness-105 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.trainingTeaser.whatsAppCta}</span>
                </a>

                <Link
                  href={`/${locale}/training`}
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 text-espresso font-semibold text-xs uppercase tracking-wider hover:border-gold hover:text-gold transition-colors shadow-sm group"
                >
                  <span>{t.trainingTeaser.cta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right Column: Clean Photo + Docked Info Card Below (Zero overlap!) */}
            <div className="lg:col-span-5 max-w-md mx-auto lg:max-w-none w-full space-y-4">
              <div className="group relative aspect-[4/5] rounded-3xl overflow-hidden shadow-xl bg-[#E5DDD0] border-2 border-[#FAF7F2]">
                <Image
                  src="/images/training/barista-craft.jpg"
                  alt={t.trainingTeaser.photoTag}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 460px"
                  quality={82}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/85 via-[#1B1713]/15 to-transparent pointer-events-none" />

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-gold-light block">
                    {t.trainingTeaser.photoTag}
                  </span>
                  <p className="text-sm sm:text-base font-bold mt-1 leading-snug">
                    {t.trainingTeaser.photoCaption}
                  </p>
                </div>
              </div>

              {/* Cleanly Docked Format Badge Underneath (Never blocks photo text!) */}
              <div className="bg-[#FAF7F2] p-4 sm:p-5 rounded-2xl border border-gold/25 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold-dark flex-shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-espresso leading-tight">
                    {t.trainingTeaser.formatBadgeTitle}
                  </p>
                  <p className="text-xs font-normal text-espresso/65 mt-0.5 leading-snug">
                    {t.trainingTeaser.formatBadgeSub}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
