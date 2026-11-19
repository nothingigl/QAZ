import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Instagram } from "@/components/icons";
import Reveal from "./reveal";

interface FounderProps {
  locale: Locale;
}

const founderValues: Record<Locale, string[]> = {
  ru: [
    "Личное присутствие за барной стойкой каждый день",
    "Свежеобжаренное зерно категории Specialty (90+ Cup Score)",
    "Индивидуальное наставничество и передача живого опыта",
  ],
  kk: [
    "Күн сайын бар үстелінде жеке өзі дайындайды",
    "Жаңа қуырылған Specialty дәндері (90+ Cup Score)",
    "Жеке тәлімгерлік және нақты тәжірибемен бөлісу",
  ],
  en: [
    "Personally behind the espresso bar every single day",
    "Freshly roasted Specialty micro-lots (90+ Cup Score)",
    "1-on-1 mentorship and hands-on craft transmission",
  ],
  tr: [
    "Her gün bizzat espresso barının başında",
    "Taze kavrulmuş Nitelikli Kahve (90+ Cup Score)",
    "Birebir mentorluk ve gerçek bar deneyimi aktarımı",
  ],
};

export default function Founder({ locale }: FounderProps) {
  const t = translations[locale];

  return (
    <section
      id="founder"
      className="cv-auto relative py-20 md:py-32 bg-[#FAF7F2] border-t border-[#29241E]/10 overflow-hidden"
    >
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

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Authentic Portrait of Founder Qazybek */}
            <div className="lg:col-span-6 relative">
              <div className="relative group max-w-lg mx-auto lg:max-w-none">
                {/* Decorative Frame Line */}
                <div className="absolute -inset-4 rounded-3xl border border-gold/20 -rotate-1 group-hover:rotate-0 transition-transform duration-700 pointer-events-none" />

                {/* Portrait Container */}
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-[#E5DDD0] border border-[#29241E]/10">
                  <Image
                    src="/images/founder/kazybek-barista.jpg"
                    alt="Қазыбек — Шеф-бариста и основатель QAZBEK'S COFFEE"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 550px"
                    quality={80}
                  />

                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent pointer-events-none" />

                  {/* Bottom Overlay Label */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest uppercase text-gold-light block">
                        FOUNDER & HEAD BARISTA
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                        {siteConfig.founder}
                      </h3>
                    </div>

                    <a
                      href={siteConfig.instagram.founder}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/45 hover:bg-gold transition-colors text-xs font-medium text-white border border-white/15"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>

                {/* Floating Philosophy Card */}
                <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#F5F0E7] p-5 rounded-2xl border border-gold/30 shadow-editorial max-w-[270px]">
                  <div className="flex items-center gap-2 mb-2 text-gold">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[10px] font-mono uppercase font-bold tracking-wider">
                      PERSONAL CRAFT
                    </span>
                  </div>
                  <p className="text-sm font-serif text-espresso/90 leading-relaxed italic">
                    {t.founderTeaser.quote}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Founder Narrative & Authentic Story */}
            <div className="lg:col-span-6 space-y-6 lg:pl-6">
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-espresso uppercase leading-[1.08]">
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
                {founderValues[locale].map((val, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0" />
                    <span>{val}</span>
                  </div>
                ))}
              </div>

              {/* Call to Action Button */}
              <div className="pt-6">
                <Link
                  href={`/${locale}/story`}
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-xs uppercase tracking-widest hover:bg-gold-dark transition-colors duration-300 shadow-md group"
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
