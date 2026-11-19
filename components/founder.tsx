import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
      className="cv-auto relative py-12 sm:py-16 md:py-24 bg-[#FAF7F2] border-t border-[#29241E]/10 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
        <Reveal>
          {/* Equal-height symmetrical 2-column layout on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 lg:items-stretch">
            {/* Left Column: Portrait stretches to match right column height flush top-to-bottom */}
            <div className="lg:col-span-5 max-w-[360px] sm:max-w-md lg:max-w-none mx-auto w-full flex">
              <div className="group relative w-full aspect-square sm:aspect-[4/5] lg:aspect-auto lg:min-h-[480px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-[#E5DDD0] border border-[#29241E]/10">
                <Image
                  src="/images/founder/kazybek-barista.jpg"
                  alt={`${siteConfig.founder} — ${t.common.founderRole}`}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 360px, (max-width: 1024px) 448px, 480px"
                  quality={82}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/85 via-[#1B1713]/15 to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-end justify-between gap-3 text-white">
                  <div className="min-w-0">
                    <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-gold-light block truncate">
                      {t.common.founderRole}
                    </span>
                    <h3 className="text-lg sm:text-2xl font-extrabold tracking-tight mt-0.5">
                      {siteConfig.founder}
                    </h3>
                  </div>

                  <a
                    href={siteConfig.instagram.founder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-white/15 hover:bg-gold text-white transition-colors text-[11px] sm:text-xs font-semibold border border-white/20"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Aligned top-to-top and bottom-to-bottom with portrait */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-5 sm:gap-6">
              <div className="space-y-4">
                {/* Section Header Tag */}
                <div className="flex items-center gap-3">
                  <span className="tabular-nums text-xs font-bold text-gold tracking-widest">
                    {t.founderTeaser.sectionNum}
                  </span>
                  <span className="w-8 h-[1px] bg-gold/50" />
                  <span className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-espresso/60">
                    {t.founderTeaser.sectionTag}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl md:text-[2.65rem] font-extrabold tracking-tight text-espresso uppercase leading-[1.08]">
                  {t.founderTeaser.headline}
                </h2>

                <p className="text-[15px] sm:text-lg text-gold-dark font-semibold leading-snug">
                  {t.founderTeaser.subheadline}
                </p>

                <div className="space-y-3 text-espresso/80 leading-relaxed text-[14px] sm:text-base font-normal">
                  <p>{t.founderTeaser.p1}</p>
                  <p>{t.founderTeaser.p2}</p>
                </div>
              </div>

              {/* Bottom group: Values + CTA anchored flush to bottom */}
              <div className="space-y-5">
                <div className="space-y-2.5">
                  {t.founderTeaser.values.map((val, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 sm:p-3.5 rounded-xl bg-[#F5F0E7]/85 border border-[#29241E]/8"
                    >
                      <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0" />
                      <span className="text-[13px] sm:text-sm font-semibold text-espresso leading-snug">
                        {val}
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  <Link
                    href={`/${locale}/story`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-xs uppercase tracking-wider hover:bg-gold-dark transition-colors duration-300 shadow-md group"
                  >
                    <span>{t.founderTeaser.cta}</span>
                    <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
