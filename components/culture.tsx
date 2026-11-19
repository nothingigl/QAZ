import React from "react";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { Sparkles, Gauge, Flame, Bean } from "lucide-react";
import Reveal from "./reveal";

interface CultureProps {
  locale: Locale;
}

const specs: Record<Locale, { pressure: string; boiler: string; origin: string }> = {
  ru: {
    pressure: "1.10 bar стабильно",
    boiler: "121°C термоконтроль",
    origin: "Cerrado & Ethiopia 90+",
  },
  kk: {
    pressure: "1.10 bar тұрақты",
    boiler: "121°C термобақылау",
    origin: "Cerrado & Ethiopia 90+",
  },
  en: {
    pressure: "1.10 bar steady",
    boiler: "121°C thermal control",
    origin: "Cerrado & Ethiopia 90+",
  },
  tr: {
    pressure: "1.10 bar sabit basınç",
    boiler: "121°C ısı kontrolü",
    origin: "Cerrado & Ethiopia 90+",
  },
};

export default function Culture({ locale }: CultureProps) {
  const t = translations[locale];
  const s = specs[locale];

  return (
    <section
      id="culture"
      className="cv-auto relative py-24 md:py-36 bg-[#1B1713] text-[#FAF7F2] overflow-hidden"
    >
      {/* Lightweight Radial Ambient Gradients (Zero GPU blur cost) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 88% 12%, rgba(167, 134, 80, 0.12), transparent 42%), radial-gradient(circle at 12% 88%, rgba(58, 51, 43, 0.35), transparent 45%)",
        }}
      />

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
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight uppercase leading-[1.05]">
                {t.culture.headline}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#FAF7F2]/75 leading-relaxed font-normal">
                {t.culture.subheadline}
              </p>
            </div>
          </div>

          {/* Technical Calibration Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
            <div className="bg-[#241E18] p-5 sm:p-6 rounded-2xl border border-gold/20 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0">
                <Gauge className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono tracking-widest uppercase text-gold block">
                  EXTRACTION PRESSURE
                </span>
                <span className="text-base sm:text-lg font-bold">
                  {s.pressure}
                </span>
              </div>
            </div>

            <div className="bg-[#241E18] p-5 sm:p-6 rounded-2xl border border-gold/20 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono tracking-widest uppercase text-gold block">
                  BOILER STABILITY
                </span>
                <span className="text-base sm:text-lg font-bold">
                  {s.boiler}
                </span>
              </div>
            </div>

            <div className="bg-[#241E18] p-5 sm:p-6 rounded-2xl border border-gold/20 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0">
                <Bean className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono tracking-widest uppercase text-gold block">
                  ORIGIN SELECTION
                </span>
                <span className="text-base sm:text-lg font-bold">
                  {s.origin}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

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
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#241E18] border border-[#FAF7F2]/10 shadow-xl transition-[border-color,transform] duration-300 hover:border-gold/60 hover:-translate-y-1"
              >
                {/* Photo */}
                <Image
                  src={drink.image}
                  alt={drink.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  quality={78}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#110E0B] via-[#110E0B]/35 to-transparent pointer-events-none" />

                {/* Card Top Category Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className="px-2.5 py-1 rounded-md bg-black/60 text-[10px] font-mono tracking-wider uppercase text-gold-light border border-white/10">
                    {drink.category}
                  </span>
                  <span className="text-[11px] font-mono text-white/60">
                    0{index + 1}
                  </span>
                </div>

                {/* Bottom Overlaid Information */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                  <h4 className="text-lg sm:text-xl font-bold text-white uppercase tracking-tight mb-1.5 group-hover:text-gold transition-colors">
                    {drink.name}
                  </h4>
                  <p className="text-xs text-white/80 leading-relaxed font-normal">
                    {drink.notes}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#FAF7F2]/45 font-mono tracking-wide">
            {t.culture.drinksNote}
          </p>
        </div>
      </div>
    </section>
  );
}
