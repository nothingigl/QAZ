import React from "react";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { Compass, ShieldCheck, ArrowUpRight, MapPin } from "lucide-react";
import Reveal from "./reveal";
import ReviewForm from "./review-form";

interface ReviewsProps {
  locale: Locale;
}

export default function Reviews({ locale }: ReviewsProps) {
  const t = translations[locale];

  return (
    <section className="cv-auto py-12 sm:py-16 md:py-24 bg-[#FAF7F2] border-t border-[#29241E]/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 lg:items-stretch">
            {/* Left Column: Heading + Full-Height 2GIS Card (Zero empty gap in middle!) */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="space-y-3.5">
                <div className="flex items-center gap-3">
                  <span className="tabular-nums text-xs font-bold text-gold tracking-widest">
                    {t.reviews.sectionNum}
                  </span>
                  <span className="w-8 h-[1px] bg-gold/50" />
                  <span className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-espresso/60">
                    {t.reviews.sectionTag}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl md:text-[2.65rem] font-extrabold tracking-tight text-espresso uppercase leading-[1.08]">
                  {t.reviews.headline}
                </h2>

                <p className="text-[14px] sm:text-base text-espresso/75 leading-relaxed font-normal max-w-lg">
                  {t.reviews.subheadline}
                </p>
              </div>

              {/* Genuine Transparency Card fills remaining column height smoothly */}
              <div className="flex-1 bg-[#F5F0E7] p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-gold/30 shadow-sm flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-gold-dark text-[11px] sm:text-xs uppercase font-bold tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-gold flex-shrink-0" />
                    <span>{t.reviews.verifiedTag}</span>
                  </div>

                  <p className="text-[14px] sm:text-base text-espresso/85 leading-relaxed font-normal">
                    {t.reviews.notice}
                  </p>

                  <div className="pt-2 border-t border-[#29241E]/10 flex items-center gap-2.5 text-xs text-espresso/65 font-medium">
                    <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                    <span>{siteConfig.address[locale]}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  <a
                    href={siteConfig.twoGisUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-espresso text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider hover:bg-gold-dark transition-colors shadow-sm"
                  >
                    <Compass className="w-4 h-4 text-gold flex-shrink-0" />
                    <span>{t.reviews.twoGisAction}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0" />
                  </a>

                  <a
                    href={siteConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#FAF7F2] border border-espresso/20 text-espresso text-xs font-semibold uppercase tracking-wider hover:border-gold hover:text-gold-dark transition-colors shadow-sm"
                  >
                    <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                    <span>{t.reviews.googleMapsAction}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Formspree Review Card matching full height */}
            <div className="lg:col-span-6 flex">
              <div className="w-full">
                <ReviewForm locale={locale} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
