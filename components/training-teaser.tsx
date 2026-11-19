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

const mentorSub: Record<Locale, string> = {
  ru: "Практика за барной стойкой",
  kk: "Бар үстеліндегі нақты тәжірибе",
  en: "Hands-on espresso bar practice",
  tr: "Bar başında birebir pratik",
};

export default function TrainingTeaser({ locale }: TrainingTeaserProps) {
  const t = translations[locale];

  return (
    <section className="cv-auto py-20 md:py-32 bg-[#EBE3D7]/60 border-t border-[#29241E]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs font-bold text-gold-dark tracking-widest">
            {t.trainingTeaser.sectionNum}
          </span>
          <span className="w-8 h-[1px] bg-gold-dark/40" />
          <span className="text-xs uppercase font-bold tracking-widest text-espresso/60">
            {t.trainingTeaser.sectionTag}
          </span>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Information & Practical Highlights */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-espresso uppercase leading-[1.08]">
                {t.trainingTeaser.headline}
              </h2>

              <p className="text-lg text-gold-dark font-medium leading-snug">
                {t.trainingTeaser.subheadline}
              </p>

              <p className="text-sm sm:text-base text-espresso/80 leading-relaxed">
                {t.trainingTeaser.p1}
              </p>

              {/* Checklist */}
              <div className="space-y-3 pt-2">
                {t.trainingTeaser.highlights.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1 w-4 h-4 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 text-gold-dark">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-espresso/90">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="pt-6 flex flex-wrap items-center gap-4">
                <a
                  href={getWhatsAppLink(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-xs uppercase tracking-widest hover:brightness-105 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.trainingTeaser.whatsAppCta}</span>
                </a>

                <Link
                  href={`/${locale}/training`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 text-espresso font-semibold text-xs uppercase tracking-widest hover:border-gold hover:text-gold transition-colors shadow-sm group"
                >
                  <span>{t.trainingTeaser.cta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right Column: Visual Composition with V60 & Flavor Wheel */}
            <div className="lg:col-span-5 relative">
              <div className="relative group max-w-md mx-auto">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-[#E5DDD0] border-2 border-[#FAF7F2]">
                  <Image
                    src="/images/training/barista-craft.jpg"
                    alt="Практика заваривания фильтр-кофе в QAZBEK'S COFFEE"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 450px"
                    quality={80}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-gold-light block">
                      CRAFT & SENSORY
                    </span>
                    <p className="text-sm font-bold mt-1">
                      Hario V60 · SCA Wheel · Dialing Espresso
                    </p>
                  </div>
                </div>

                {/* Small Floating Card */}
                <div className="absolute -bottom-4 -left-6 bg-[#FAF7F2] p-4 rounded-xl border border-gold/30 shadow-editorial hidden sm:flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-gold" />
                  <div className="text-xs">
                    <p className="font-bold text-espresso">1-on-1 Mentorship</p>
                    <p className="text-espresso/60 text-[11px]">
                      {mentorSub[locale]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
