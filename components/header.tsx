"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { Menu, Globe, ChevronDown, Compass } from "lucide-react";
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
  const pathname = usePathname();
  const t = translations[locale];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Compute equivalent URL when switching locale
  const getLocaleUrl = (newLocale: Locale) => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) return `/${newLocale}`;
    segments[0] = newLocale;
    return `/${segments.join("/")}`;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#29241E]/10 py-3 shadow-sm"
            : "bg-transparent py-5 md:py-6"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12 flex items-center justify-between">
          {/* Logo & Brand Wordmark */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="QAZBEK'S COFFEE"
          >
            <div className="relative w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden border border-gold/40 shadow-sm transition-transform duration-300 group-hover:scale-105">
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
              <span className="font-sans font-bold text-base md:text-lg tracking-wider text-espresso uppercase leading-tight group-hover:text-gold transition-colors">
                QAZBEK’S COFFEE
              </span>
              <span className="text-[10px] tracking-widest text-[#29241E]/60 uppercase font-medium">
                EST. 2024 · ATELIER
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-[13px] uppercase tracking-wider font-semibold text-espresso/80">
            <Link
              href={`/${locale}`}
              className="hover:text-gold transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold hover:after:w-full after:transition-all"
            >
              {t.nav.home}
            </Link>
            <Link
              href={`/${locale}/story`}
              className="hover:text-gold transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold hover:after:w-full after:transition-all"
            >
              {t.nav.story}
            </Link>
            <Link
              href={`/${locale}#culture`}
              className="hover:text-gold transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold hover:after:w-full after:transition-all"
            >
              {t.nav.culture}
            </Link>
            <Link
              href={`/${locale}#gallery`}
              className="hover:text-gold transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold hover:after:w-full after:transition-all"
            >
              {t.nav.gallery}
            </Link>
            <Link
              href={`/${locale}/training`}
              className="hover:text-gold transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold hover:after:w-full after:transition-all"
            >
              {t.nav.training}
            </Link>
            <Link
              href={`/${locale}#contacts`}
              className="hover:text-gold transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold hover:after:w-full after:transition-all"
            >
              {t.nav.contacts}
            </Link>
          </nav>

          {/* Right Actions: 2GIS Route Button, Language Switcher, Drawer Trigger */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Direct 2GIS Route link on desktop */}
            <a
              href={siteConfig.twoGisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold/40 text-xs font-semibold uppercase tracking-wider text-espresso hover:bg-gold/10 hover:border-gold transition-all"
            >
              <Compass className="w-3.5 h-3.5 text-gold" />
              <span>2GIS</span>
            </a>

            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream-200/60 hover:bg-cream-200 text-espresso text-xs font-semibold tracking-wider transition-colors border border-[#29241E]/10"
                aria-expanded={langMenuOpen}
                aria-label="Select Language"
              >
                <Globe className="w-3.5 h-3.5 text-espresso/70" />
                <span className="uppercase">{locale}</span>
                <ChevronDown className="w-3 h-3 text-espresso/50" />
              </button>

              {langMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-50"
                    onClick={() => setLangMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-36 bg-[#FAF7F2] rounded-xl shadow-editorial border border-[#29241E]/10 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-200">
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
                        <span className="text-[10px] text-espresso/40 font-mono">
                          {lang.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Mobile / Universal Menu Drawer Button */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="p-2 rounded-full hover:bg-cream-200/70 text-espresso transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Open Navigation Drawer"
            >
              <Menu className="w-6 h-6 text-espresso" />
            </button>
          </div>
        </div>
      </header>

      {/* Right-Side Slide Drawer */}
      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        locale={locale}
      />
    </>
  );
}
