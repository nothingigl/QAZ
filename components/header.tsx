"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { Menu, Globe, ChevronDown, Compass, MapPin, Gift } from "lucide-react";
import Drawer from "./drawer";

interface HeaderProps {
  locale: Locale;
}

const languages: { code: Locale; label: string; native: string }[] = [
  { code: "ru", label: "RU", native: "Русский" },
  { code: "kk", label: "KK", native: "Қазақша" },
  { code: "en", label: "EN", native: "English" },
  { code: "tr", label: "TR", native: "Türkçe" },
];

export default function Header({ locale }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const scrolledRef = useRef(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const t = translations[locale];

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const isScrolled = y > 32;
      if (isScrolled !== scrolledRef.current) {
        scrolledRef.current = isScrolled;
        setScrolled(isScrolled);
      }

      if (progressRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio =
          docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!langMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [langMenuOpen]);

  const getLocaleUrl = (newLocale: Locale) => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) return `/${newLocale}`;
    segments[0] = newLocale;
    return `/${segments.join("/")}`;
  };

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const isStory = pathname.startsWith(`/${locale}/story`);
  const isTraining = pathname.startsWith(`/${locale}/training`);

  const navLinkClass = (active: boolean) =>
    `py-1 relative transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-gold after:transition-[width] after:duration-300 ${
      active
        ? "text-gold after:w-full"
        : "hover:text-gold after:w-0 hover:after:w-full"
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,padding,box-shadow,border-color] duration-300 ${
          scrolled
            ? "bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#29241E]/10 py-2 md:py-3 shadow-sm"
            : "bg-transparent py-2.5 md:py-5"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 md:px-10 lg:px-6 xl:px-12 flex items-center justify-between gap-2 lg:gap-3">
          {/* Logo & Brand Wordmark (Always visible and never truncated) */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-1.5 sm:gap-2.5 xl:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full flex-shrink-0"
            aria-label="QAZBEK'S COFFEE"
          >
            <div className="relative w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 xl:w-11 xl:h-11 rounded-full overflow-hidden border border-gold/40 shadow-sm transition-transform duration-300 group-hover:scale-105 bg-cream-200 flex-shrink-0">
              <Image
                src="/images/logo.jpg"
                alt="QAZBEK'S COFFEE Logo"
                fill
                className="object-cover"
                sizes="44px"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-[11px] sm:text-sm md:text-base lg:text-[15px] xl:text-lg tracking-normal sm:tracking-wide text-espresso uppercase leading-tight group-hover:text-gold transition-colors whitespace-nowrap">
                QAZBEK’S COFFEE
              </span>
              <span className="text-[7.5px] sm:text-[9px] md:text-[10px] tracking-[0.04em] sm:tracking-wider xl:tracking-widest text-[#29241E]/60 uppercase font-medium whitespace-nowrap">
                {t.common.brandSubtitle}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-6 text-[11px] xl:text-[13px] uppercase tracking-wide xl:tracking-wider font-semibold text-espresso/80 whitespace-nowrap">
            <Link href={`/${locale}`} className={navLinkClass(isHome)}>
              {t.nav.home}
            </Link>
            <Link href={`/${locale}/story`} className={navLinkClass(isStory)}>
              {t.nav.story}
            </Link>
            <Link href={`/${locale}#gallery`} className={navLinkClass(false)}>
              {t.nav.gallery}
            </Link>
            <Link
              href={`/${locale}/training`}
              className={navLinkClass(isTraining)}
            >
              {t.nav.training}
            </Link>
            <Link href={`/${locale}#contacts`} className={navLinkClass(false)}>
              {t.nav.contacts}
            </Link>
          </nav>

          {/* Right Actions: Promo 5+1 (mobile only), 2GIS, Google Maps, Language Switcher, Drawer Trigger */}
          <div className="flex items-center gap-1 sm:gap-2 xl:gap-2.5 flex-shrink-0">
            <a
              href={siteConfig.promoAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex md:hidden items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-gold to-gold-light hover:brightness-105 text-espresso text-[9.5px] sm:text-xs font-extrabold uppercase tracking-tight sm:tracking-wider shadow-sm border border-gold-dark/25 transition-all whitespace-nowrap flex-shrink-0"
            >
              <Gift className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-espresso flex-shrink-0" />
              <span>{t.common.promoCta}</span>
            </a>

            <a
              href={siteConfig.twoGisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full border border-gold/40 text-[11px] xl:text-xs font-semibold uppercase tracking-wider text-espresso hover:bg-gold/10 hover:border-gold transition-colors whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 text-gold flex-shrink-0" />
              <span>2GIS</span>
            </a>

            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full border border-gold/40 text-[11px] xl:text-xs font-semibold uppercase tracking-wider text-espresso hover:bg-gold/10 hover:border-gold transition-colors whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
              <span>Google Maps</span>
            </a>

            {/* Compact Language Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-0.5 sm:gap-1 md:gap-1.5 px-1.5 sm:px-2.5 xl:px-3 py-1 md:py-1.5 rounded-full bg-cream-200/75 hover:bg-cream-200 text-espresso text-[10px] sm:text-[11px] md:text-xs font-semibold tracking-wider transition-colors border border-[#29241E]/10"
                aria-expanded={langMenuOpen}
                aria-label="Select Language"
              >
                <Globe className="w-3 h-3 md:w-3.5 md:h-3.5 text-espresso/70" />
                <span className="uppercase">{locale}</span>
                <ChevronDown
                  className={`w-2.5 h-2.5 md:w-3 md:h-3 text-espresso/50 transition-transform duration-200 ${
                    langMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {langMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-50"
                    onClick={() => setLangMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-36 bg-[#FAF7F2] rounded-xl shadow-editorial border border-[#29241E]/10 py-1.5 z-50 animate-fade-in">
                    {languages.map((lang) => (
                      <Link
                        key={lang.code}
                        href={getLocaleUrl(lang.code)}
                        onClick={() => setLangMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-2 text-xs font-medium transition-colors ${
                          locale === lang.code
                            ? "bg-gold/15 text-gold-dark font-bold"
                            : "text-espresso hover:bg-cream-200/50"
                        }`}
                      >
                        <span>{lang.native}</span>
                        <span className="text-[10px] text-espresso/40 font-semibold">
                          {lang.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Menu Drawer Trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="p-1 sm:p-1.5 md:p-2 rounded-full hover:bg-cream-200/70 text-espresso transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Open Navigation Drawer"
            >
              <Menu className="w-5 h-5 md:w-6 md:h-6 text-espresso" />
            </button>
          </div>
        </div>

        {/* GPU-accelerated reading progress bar */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-dark via-gold to-gold-light origin-left scale-x-0 pointer-events-none"
        />
      </header>

      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        locale={locale}
      />
    </>
  );
}
