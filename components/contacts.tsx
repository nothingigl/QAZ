import React from "react";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { siteConfig, getWhatsAppLink } from "@/content/site";
import {
  Compass,
  Clock,
  Phone,
  MessageCircle,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { Instagram } from "@/components/icons";
import CopyPhone from "./copy-phone";
import Reveal from "./reveal";

interface ContactsProps {
  locale: Locale;
}

export default function Contacts({ locale }: ContactsProps) {
  const t = translations[locale];

  return (
    <section
      id="contacts"
      className="cv-auto py-12 sm:py-16 md:py-24 bg-[#F5F0E7] border-t border-[#29241E]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
        <Reveal>
          {/* Equal-height symmetrical 2-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 lg:items-stretch">
            {/* Left Column: Contacts Information */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="tabular-nums text-xs font-bold text-gold tracking-widest">
                    {t.contacts.sectionNum}
                  </span>
                  <span className="w-8 h-[1px] bg-gold/50" />
                  <span className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-espresso/60">
                    {t.contacts.sectionTag}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl md:text-[2.65rem] font-extrabold tracking-tight text-espresso uppercase leading-[1.08]">
                  {t.contacts.headline}
                </h2>
                <p className="text-[14px] sm:text-base text-espresso/75 leading-relaxed font-normal">
                  {t.contacts.subheadline}
                </p>
              </div>

              {/* Contact Details List */}
              <div className="space-y-3 sm:space-y-3.5">
                {/* Working Hours */}
                <div className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-espresso/50 block mb-0.5">
                      {t.contacts.hoursLabel}
                    </span>
                    <p className="text-sm sm:text-base font-bold text-espresso">
                      {t.contacts.hoursValue}
                    </p>
                    <span className="text-xs text-gold-dark font-medium">
                      {siteConfig.openingHours.daily} · {t.common.dailyShort}
                    </span>
                  </div>
                </div>

                {/* Phone & WhatsApp + Copy */}
                <div className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-espresso/50 block mb-0.5">
                      {t.contacts.phoneLabel}
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                        className="text-sm sm:text-base font-bold tabular-nums text-espresso hover:text-gold transition-colors"
                      >
                        {siteConfig.phone}
                      </a>
                      <CopyPhone phone={siteConfig.phone} locale={locale} />
                    </div>
                    <a
                      href={getWhatsAppLink(locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#1D9F4E] hover:underline font-semibold mt-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{t.contacts.whatsAppChat}</span>
                    </a>
                  </div>
                </div>

                {/* Instagram Links */}
                <div className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-espresso/50 block mb-1">
                      {t.contacts.instaLabel}
                    </span>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] sm:text-sm font-semibold">
                      <a
                        href={siteConfig.instagram.coffee}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-espresso hover:text-gold transition-colors inline-flex items-center gap-1"
                      >
                        <span>@qazbeks_coffee</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-espresso/40" />
                      </a>
                      <a
                        href={siteConfig.instagram.founder}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-espresso/70 hover:text-gold transition-colors inline-flex items-center gap-1"
                      >
                        <span>@barista_kazybek</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-espresso/40" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Map Card stretches flush with left column */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-espresso shadow-xl sm:shadow-2xl border border-gold/30">
                <div className="relative flex-1 min-h-[220px] sm:min-h-[280px] bg-[#241E18]">
                  <Image
                    src="/images/gallery/08-entrance-neon.jpg"
                    alt="QAZBEK'S COFFEE"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 600px"
                    quality={80}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/35 to-transparent pointer-events-none" />

                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                    <span className="px-3 py-1 rounded-full bg-black/65 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-white border border-white/20 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold" />
                      <span>{t.contacts.mapBadge}</span>
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-7 text-white space-y-3.5 sm:space-y-4 flex-shrink-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg sm:text-2xl font-extrabold uppercase tracking-tight">
                        QAZBEK’S COFFEE
                      </h3>
                      <p className="text-xs text-white/70 mt-1 font-medium">
                        {siteConfig.address[locale]}
                      </p>
                    </div>

                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold flex-shrink-0">
                      <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
                    {t.contacts.mapNotice}
                  </p>

                  <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                    <a
                      href={siteConfig.twoGisUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gold hover:bg-gold-light text-espresso font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
                    >
                      <Compass className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{t.contacts.openTwoGis}</span>
                    </a>

                    <a
                      href={siteConfig.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-white/10 hover:bg-gold text-white hover:text-espresso border border-gold/45 font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
                    >
                      <MapPin className="w-4 h-4 text-gold group-hover:text-espresso transition-colors flex-shrink-0" />
                      <span className="truncate">{t.contacts.openGoogleMaps}</span>
                    </a>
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
