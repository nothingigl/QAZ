"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Locale, translations } from "@/content/translations";
import { siteConfig, getWhatsAppLink } from "@/content/site";
import { X, MessageCircle, Compass, Clock, MapPin, Gift, ArrowUpRight } from "lucide-react";
import { Instagram } from "@/components/icons";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  locale: Locale;
}

export default function Drawer({ isOpen, onClose, locale }: DrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const t = translations[locale];

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1B1713]/65 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div
        ref={drawerRef}
        className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col justify-between p-6 sm:p-8 overflow-y-auto animate-slide-in-right border-l border-[#29241E]/10"
      >
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-[#29241E]/10">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gold/40 bg-cream-200">
                <Image
                  src="/images/logo.jpg"
                  alt="QAZBEK'S COFFEE"
                  fill
                  className="object-cover"
                  sizes="36px"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm tracking-wide uppercase text-espresso">
                  QAZBEK’S COFFEE
                </span>
                <span className="text-[10px] text-espresso/55 tracking-widest uppercase font-medium">
                  {t.common.est}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-cream-200 text-espresso transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label={t.common.close}
            >
              <X className="w-6 h-6 text-espresso" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="py-8 flex flex-col gap-5">
            {[
              { href: `/${locale}`, label: t.nav.home, num: "01" },
              { href: `/${locale}/story`, label: t.nav.story, num: "02" },
              { href: `/${locale}#gallery`, label: t.nav.gallery, num: "03" },
              { href: `/${locale}/training`, label: t.nav.training, num: "04" },
              { href: `/${locale}#contacts`, label: t.nav.contacts, num: "05" },
            ].map((item) => (
              <Link
                key={item.num}
                href={item.href}
                onClick={onClose}
                className="group flex items-center justify-between text-xl font-bold tracking-tight text-espresso hover:text-gold transition-colors"
              >
                <span>{item.label}</span>
                <span className="text-xs tabular-nums font-medium text-espresso/30 group-hover:text-gold transition-colors">
                  {item.num}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Details & Direct CTAs */}
        <div className="pt-6 border-t border-[#29241E]/10 space-y-4">
          <div className="flex items-center gap-2.5 text-xs text-espresso/75">
            <Clock className="w-4 h-4 text-gold flex-shrink-0" />
            <span>{t.common.openDaily}</span>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-espresso/75">
            <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
            <span>{siteConfig.address[locale]}</span>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-2">
            <a
              href={siteConfig.promoAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-gold via-gold-light to-gold hover:brightness-105 text-espresso text-xs font-extrabold tracking-wider uppercase transition-all shadow-md ring-1 ring-gold-dark/25"
            >
              <Gift className="w-4 h-4 text-espresso flex-shrink-0" />
              <span>{t.common.promoCta}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-espresso/80 flex-shrink-0" />
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={siteConfig.twoGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-espresso text-[#FAF7F2] text-xs font-semibold tracking-wider uppercase hover:bg-espresso-light transition-colors shadow-sm"
              >
                <Compass className="w-4 h-4 text-gold flex-shrink-0" />
                <span>2GIS</span>
              </a>

              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-espresso text-[#FAF7F2] text-xs font-semibold tracking-wider uppercase hover:bg-espresso-light transition-colors shadow-sm"
              >
                <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                <span className="truncate">Google Maps</span>
              </a>
            </div>

            <a
              href={getWhatsAppLink(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] text-white text-xs font-semibold tracking-wider uppercase hover:brightness-105 transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-between pt-3 text-xs text-espresso/60">
            <a
              href={siteConfig.instagram.coffee}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>@qazbeks_coffee</span>
            </a>

            <a
              href={siteConfig.instagram.founder}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              <span>@barista_kazybek</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
