import React from "react";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { Sparkles } from "lucide-react";
import Reveal from "./reveal";

interface CultureProps {
  locale: Locale;
}

export default function Culture({ locale }: CultureProps) {
  const t = translations[locale];

  return (
    <section
      id="culture"
      className="cv-auto relative py-20 md:py-28 bg-[#1B1713] text-[#FAF7F2] overflow-hidden"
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
        <Reveal>
          {/* Curated Drinks Row: 4 Cards with Overlaid Typography */}
          <div>
            <div className="flex items-center justify-between mb-10 pb-4 border-b border-[#FAF7F2]/10">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-gold flex-shrink-0" />
                <span>{t.culture.drinksTitle}</span>
              </h2>
              <span className="text-xs text-gold-light uppercase tracking-widest hidden sm:inline">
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
                    <span className="px-2.5 py-1 rounded-md bg-black/60 text-[10px] tracking-wider uppercase text-gold-light border border-white/10">
                      {drink.category}
                    </span>
                    <span className="text-[11px] tabular-nums text-white/60">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Bottom Overlaid Information */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight mb-1.5 group-hover:text-gold transition-colors">
                      {drink.name}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed font-normal">
                      {drink.notes}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs text-[#FAF7F2]/50 tracking-wide">
              {t.culture.drinksNote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
