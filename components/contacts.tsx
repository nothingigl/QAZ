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

const contactExtras: Record<
  Locale,
  { whatsAppChat: string; openTwoGis: string; dailyShort: string }
> = {
  ru: {
    whatsAppChat: "Написать в WhatsApp",
    openTwoGis: "Открыть в приложении 2GIS",
    dailyShort: "8:00 — 22:00 · Без выходных",
  },
  kk: {
    whatsAppChat: "WhatsApp-қа жазу",
    openTwoGis: "2GIS қосымшасында ашу",
    dailyShort: "8:00 — 22:00 · Демалыссыз",
  },
  en: {
    whatsAppChat: "Chat on WhatsApp",
    openTwoGis: "Open in 2GIS App",
    dailyShort: "8:00 — 22:00 · Daily",
  },
  tr: {
    whatsAppChat: "WhatsApp’tan yazın",
    openTwoGis: "2GIS Uygulamasında Aç",
    dailyShort: "8:00 — 22:00 · Her gün",
  },
};

export default function Contacts({ locale }: ContactsProps) {
  const t = translations[locale];
  const extra = contactExtras[locale];

  return (
    <section
      id="contacts"
      className="cv-auto py-24 md:py-36 bg-[#F5F0E7] border-t border-[#29241E]/10"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs font-bold text-gold tracking-widest">
            {t.contacts.sectionNum}
          </span>
          <span className="w-8 h-[1px] bg-gold/50" />
          <span className="text-xs uppercase font-bold tracking-widest text-espresso/60">
            {t.contacts.sectionTag}
          </span>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Contacts Information */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-espresso uppercase leading-[1.08]">
                  {t.contacts.headline}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-espresso/70 leading-relaxed">
                  {t.contacts.subheadline}
                </p>
              </div>

              {/* Contact Details List */}
              <div className="space-y-5">
                {/* Working Hours */}
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-espresso/50 block mb-0.5">
                      {t.contacts.hoursLabel}
                    </span>
                    <p className="text-base font-bold text-espresso">
                      {siteConfig.openingHours[locale]}
                    </p>
                    <span className="text-xs text-gold-dark font-medium">
                      {extra.dailyShort}
                    </span>
                  </div>
                </div>

                {/* Phone & WhatsApp + Copy */}
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-mono uppercase tracking-wider text-espresso/50 block mb-0.5">
                      {t.contacts.phoneLabel}
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                        className="text-base font-bold text-espresso hover:text-gold transition-colors"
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
                      <span>{extra.whatsAppChat}</span>
                    </a>
                  </div>
                </div>

                {/* Instagram Links */}
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0 mt-0.5">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-espresso/50 block mb-1">
                      {t.contacts.instaLabel}
                    </span>
                    <div className="flex flex-wrap gap-4 text-sm font-semibold">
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

              {/* Direct 2GIS Action */}
              <div className="pt-2">
                <a
                  href={siteConfig.twoGisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-xs uppercase tracking-widest hover:bg-gold-dark transition-colors duration-300 shadow-md group"
                >
                  <Compass className="w-4 h-4 text-gold group-hover:rotate-45 transition-transform duration-300" />
                  <span>{t.contacts.routeCta}</span>
                  <ArrowUpRight className="w-4 h-4 text-gold" />
                </a>
              </div>
            </div>

            {/* Right Column: Visual Map Card with Atelier Entrance Photo */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden bg-espresso shadow-2xl border border-gold/30">
                {/* Photo of Real Entrance */}
                <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-[#241E18]">
                  <Image
                    src="/images/gallery/08-entrance-neon.jpg"
                    alt="QAZBEK'S COFFEE — Входная группа"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 600px"
                    quality={80}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/40 to-transparent pointer-events-none" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1.5 rounded-full bg-black/65 text-[10px] font-mono tracking-widest uppercase text-white border border-white/20 flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-gold" />
                      <span>2GIS VERIFIED PLACE</span>
                    </span>
                  </div>
                </div>

                {/* Map Information Panel */}
                <div className="p-6 sm:p-8 text-white space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight">
                        QAZBEK’S COFFEE
                      </h3>
                      <p className="text-xs text-white/70 mt-1 font-mono">
                        {siteConfig.address[locale]}
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold flex-shrink-0">
                      <Compass className="w-5 h-5" />
                    </div>
                  </div>

                  <p className="text-xs text-white/80 leading-relaxed font-normal">
                    {t.contacts.mapNotice}
                  </p>

                  <div className="pt-2">
                    <a
                      href={siteConfig.twoGisUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gold hover:bg-gold-light text-espresso font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
                    >
                      <Compass className="w-4 h-4" />
                      <span>{extra.openTwoGis}</span>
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
