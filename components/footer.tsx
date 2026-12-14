"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { Compass, MapPin, ArrowUp, Gift } from "lucide-react";
import { Instagram } from "@/components/icons";

interface FooterProps {
  locale: Locale;
}

export default function Footer({ locale }: FooterProps) {
  const t = translations[locale];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="cv-auto relative bg-[#120F0C] text-[#FAF7F2] pt-12 pb-24 sm:pt-16 md:pt-24 md:pb-14 border-t border-[#FAF7F2]/10 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
        {/* Top Tier: Compact 2-col Nav/Connect on phone, 12-col on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 pb-10 md:pb-14 border-b border-[#FAF7F2]/10">
          {/* Brand Presentation */}
          <div className="col-span-2 md:col-span-5 space-y-3 sm:space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden border border-gold/40 bg-[#241E18]">
                <Image
                  src="/images/logo.jpg"
                  alt="QAZBEK'S COFFEE"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm md:text-base tracking-wide uppercase">
                  QAZBEK’S COFFEE
                </span>
                <span className="text-[10px] text-gold font-semibold tracking-widest uppercase">
                  {t.common.est}
                </span>
              </div>
            </div>

            <p className="text-lg sm:text-2xl font-bold text-gold-light">
              {t.footer.quote}
            </p>

            <p className="text-xs sm:text-sm text-[#FAF7F2]/65 max-w-sm leading-relaxed font-normal">
              {t.footer.craftDeclaration}
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="col-span-1 md:col-span-3 space-y-2.5">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-gold block">
              {t.footer.navTitle}
            </span>
            <ul className="space-y-2 text-xs font-medium text-[#FAF7F2]/80 uppercase tracking-wider">
              <li>
                <Link
                  href={`/${locale}`}
                  className="hover:text-gold transition-colors"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/story`}
                  className="hover:text-gold transition-colors"
                >
                  {t.nav.story}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}#gallery`}
                  className="hover:text-gold transition-colors"
                >
                  {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/training`}
                  className="hover:text-gold transition-colors"
                >
                  {t.nav.training}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}#contacts`}
                  className="hover:text-gold transition-colors"
                >
                  {t.nav.contacts}
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials & Location */}
          <div className="col-span-1 md:col-span-4 space-y-2.5">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-gold block">
              {t.footer.connectTitle}
            </span>

            <div className="space-y-2 text-xs text-[#FAF7F2]/80 font-normal">
              <a
                href={siteConfig.instagram.coffee}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="truncate">@qazbeks_coffee</span>
              </a>

              <a
                href={siteConfig.instagram.founder}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="truncate">@barista_kazybek</span>
              </a>

              <a
                href={siteConfig.twoGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Compass className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="truncate">2GIS</span>
              </a>

              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="truncate">Google Maps</span>
              </a>

              <a
                href={siteConfig.promoAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pt-1 text-gold-light hover:text-gold font-semibold transition-colors"
              >
                <Gift className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="truncate">{t.common.promoCta}</span>
              </a>
            </div>

            <div className="pt-3">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold hover:text-white transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>{t.footer.backToTop}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Oversized Brand Statement (compact on mobile) */}
        <div className="py-6 sm:py-10 md:py-14 text-center select-none overflow-hidden">
          <span className="font-extrabold tracking-tight text-[#FAF7F2]/10 uppercase text-[10.5vw] md:text-[9.5vw] lg:text-[8.5rem] leading-none block whitespace-nowrap">
            QAZBEK’S COFFEE
          </span>
        </div>

        {/* Bottom Legal & Privacy Note */}
        <div className="pt-5 border-t border-[#FAF7F2]/10 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-[11px] sm:text-xs text-[#FAF7F2]/50 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} QAZBEK’S COFFEE. {t.footer.rights}
          </p>
          <p>{t.footer.privacyNotice}</p>
        </div>
      </div>
    </footer>
  );
}
