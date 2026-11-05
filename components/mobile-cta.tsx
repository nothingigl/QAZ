"use client";

import React from "react";
import { Locale, translations } from "@/content/translations";
import { siteConfig, getWhatsAppLink } from "@/content/site";
import { Compass, MessageCircle } from "lucide-react";

interface MobileCtaProps {
  locale: Locale;
}

export default function MobileCta({ locale }: MobileCtaProps) {
  const t = translations[locale];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 p-3 sm:p-4 bg-gradient-to-t from-[#1B1713] via-[#1B1713]/90 to-transparent pointer-events-none pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
      <div className="max-w-md mx-auto grid grid-cols-12 gap-2 pointer-events-auto">
        {/* Main 2GIS Route Action */}
        <a
          href={siteConfig.twoGisUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-9 flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-gold hover:bg-gold-light text-espresso font-bold text-xs uppercase tracking-wider shadow-xl transition-transform active:scale-95"
        >
          <Compass className="w-4 h-4 text-espresso" />
          <span className="truncate">{t.common.routeButton} (2GIS)</span>
        </a>

        {/* WhatsApp Icon Action */}
        <a
          href={getWhatsAppLink(locale)}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-3 flex items-center justify-center py-3.5 rounded-full bg-[#25D366] text-white shadow-xl hover:brightness-105 transition-transform active:scale-95"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
