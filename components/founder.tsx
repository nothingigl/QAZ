import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { ArrowRight, CheckCircle2, Quote } from "lucide-react";
import { Instagram } from "@/components/icons";
import Reveal from "./reveal";

interface FounderProps {
  locale: Locale;
}

export default function Founder({ locale }: FounderProps) {
  const t = translations[locale];

  return (
    <section
      id="founder"
      className="cv-auto relative py-20 md:py-28 bg-[#FAF7F2] border-t border-[#29241E]/10 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Header Tag */}
        <div className="flex items-center gap-3 mb-10 md:mb-14">
          <span className="tabular-nums text-xs font-bold text-gold tracking-widest">
            {t.founderTeaser.sectionNum}
          </span>
          <span className="w-8 h-[1px] bg-gold/50" />
          <span className="text-xs uppercase font-bold tracking-widest text-espresso/60">
            {t.founderTeaser.sectionTag}
          </span>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Clean Unobstructed Portrait + Docked Quote Card Below */}
            <div className="lg:col-span-5 max-w-md mx-auto lg:max-w-none w-full space-y-4">
              {/* Portrait Container */}
              <div className="group relative aspect-[4/5] rounded-3xl overflow-hidden shadow-xl bg-[#E5DDD0] border border-[#29241E]/10">
                <Image
                  src="/images/founder/kazybek-barista.jpg"
                  alt={`${siteConfig.founder} — ${t.common.founderRole}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 480px"
                  quality={82}
                />

                {/* Bottom Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/85 via-[#1B1713]/15 to-transparent pointer-events-none" />

                {/* Clean Unobstructed Bottom Bar */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-white">
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-gold-light block truncate">
                      {t.common.founderRole}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5">
                      {siteConfig.founder}
                    </h3>
                  </div>

                  <a
                    href={siteConfig.instagram.founder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-gold text-white transition-colors text-xs font-semibold border border-white/20"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>

              {/* Dedicated Editorial Quote Card (Docked cleanly underneath — zero overlap!) */}
              <div className="bg-[#F5F0E7] p-5 sm:p-6 rounded-2xl border border-gold/25 flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-gold/15 flex items-center justify-center text-gold-dark flex-shrink-0 mt-0.5">
                  <Quote className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold-dark block">
                    {t.founderTeaser.quoteLabel}
                  </span>
                  <p className="text-sm font-medium text-espresso/90 leading-relaxed">
                    {t.founderTeaser.quote}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Warm Authentic Narrative */}
            <div className="lg:col-span-7 space-y-6 lg:pt-2">
              <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold tracking-tight text-espresso uppercase leading-[1.08]">
                {t.founderTeaser.headline}
              </h2>

              <p className="text-base sm:text-lg text-gold-dark font-semibold leading-snug">
                {t.founderTeaser.subheadline}
              </p>

              <div className="space-y-4 text-espresso/80 leading-relaxed text-sm sm:text-base font-normal">
                <p>{t.founderTeaser.p1}</p>
                <p>{t.founderTeaser.p2}</p>
              </div>

              {/* Core Values List */}
              <div className="pt-2 space-y-3">
                {t.founderTeaser.values.map((val, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#F5F0E7]/80 border border-[#29241E]/8"
                  >
                    <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-espresso">
                      {val}
                    </span>
                  </div>
                ))}
              </div>

              {/* Call to Action Button */}
              <div className="pt-4">
                <Link
                  href={`/${locale}/story`}
                  className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-xs uppercase tracking-wider hover:bg-gold-dark transition-colors duration-300 shadow-md group"
                >
                  <span>{t.founderTeaser.cta}</span>
                  <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
