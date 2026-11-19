"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { Compass, ArrowUp } from "lucide-react";
import { Instagram } from "@/components/icons";

interface FooterProps {
  locale: Locale;
}

const footerExtras: Record<Locale, { backToTop: string; personalBlog: string }> =
  {
    ru: { backToTop: "В начало страницы", personalBlog: "Личный блог" },
    kk: { backToTop: "Беттің басына", personalBlog: "Жеке блог" },
    en: { backToTop: "Back to top", personalBlog: "Personal blog" },
    tr: { backToTop: "Yukarı çık", personalBlog: "Kişisel blog" },
  };

export default function Footer({ locale }: FooterProps) {
  const t = translations[locale];
  const extra = footerExtras[locale];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="cv-auto relative bg-[#120F0C] text-[#FAF7F2] pt-20 md:pt-28 pb-28 md:pb-16 border-t border-[#FAF7F2]/10 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Top Tier: Logo, Navigation, Contacts & Back to Top */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#FAF7F2]/10">
          {/* Brand Presentation */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-gold/40 bg-[#241E18]">
                <Image
                  src="/images/logo.jpg"
                  alt="QAZBEK'S COFFEE"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base tracking-wider uppercase">
                  QAZBEK’S COFFEE
                </span>
                <span className="text-[10px] text-gold font-mono tracking-widest uppercase">
                  EST. 2024 · KAZAKHSTAN
                </span>
              </div>
            </div>

            <p className="text-xl sm:text-2xl font-serif italic text-gold-light">
              {t.footer.quote}
            </p>

            <p className="text-xs text-[#FAF7F2]/60 max-w-sm leading-relaxed">
              {t.footer.craftDeclaration}
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold block">
              NAVIGATION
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
                  href={`/${locale}#culture`}
                  className="hover:text-gold transition-colors"
                >
                  {t.nav.culture}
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
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold block">
              CONNECT & VISIT
            </span>

            <div className="space-y-2.5 text-xs text-[#FAF7F2]/80">
              <a
                href={siteConfig.instagram.coffee}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Instagram className="w-4 h-4 text-gold" />
                <span>@qazbeks_coffee</span>
              </a>

              <a
                href={siteConfig.instagram.founder}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Instagram className="w-4 h-4 text-gold" />
                <span>@barista_kazybek ({extra.personalBlog})</span>
              </a>

              <a
                href={siteConfig.twoGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Compass className="w-4 h-4 text-gold" />
                <span>2GIS: {siteConfig.address[locale]}</span>
              </a>
            </div>

            {/* Back to top button */}
            <div className="pt-4">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold hover:text-white transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>{extra.backToTop}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Oversized Brand Statement for Signature Recall */}
        <div className="py-12 md:py-16 text-center select-none overflow-hidden">
          <span className="font-sans font-extrabold tracking-tighter text-[#FAF7F2]/10 uppercase text-[11.5vw] md:text-[10vw] lg:text-[9rem] leading-none block whitespace-nowrap">
            QAZBEK’S COFFEE
          </span>
        </div>

        {/* Bottom Legal & Privacy Note */}
        <div className="pt-6 border-t border-[#FAF7F2]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/50 font-mono">
          <p>
            © {new Date().getFullYear()} QAZBEK’S COFFEE. {t.footer.rights}
          </p>
          <p className="text-center sm:text-right">{t.footer.privacyNotice}</p>
        </div>
      </div>
    </footer>
  );
}
