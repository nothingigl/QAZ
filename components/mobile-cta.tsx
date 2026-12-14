"use client";

import React from "react";
import { Locale } from "@/content/translations";
import { siteConfig, getWhatsAppLink } from "@/content/site";
import { Compass, MapPin, MessageCircle } from "lucide-react";

interface MobileCtaProps {
  locale: Locale;
}

export default function MobileCta({ locale }: MobileCtaProps) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 px-4 pt-3 pb-[calc(0.65rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-[#1B1713] via-[#1B1713]/85 to-transparent pointer-events-none">
      <div className="max-w-md mx-auto flex items-center gap-2 pointer-events-auto">
        <a
          href={siteConfig.twoGisUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-0 flex items-center justify-center gap-1.5 py-3 px-3 rounded-full bg-gold hover:bg-gold-light text-espresso font-bold text-xs uppercase tracking-wider shadow-lg transition-transform active:scale-95"
        >
          <Compass className="w-4 h-4 text-espresso flex-shrink-0" />
          <span className="truncate">2GIS</span>
        </a>

        <a
          href={siteConfig.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-0 flex items-center justify-center gap-1.5 py-3 px-3 rounded-full bg-gold hover:bg-gold-light text-espresso font-bold text-xs uppercase tracking-wider shadow-lg transition-transform active:scale-95"
        >
          <MapPin className="w-4 h-4 text-espresso flex-shrink-0" />
          <span className="truncate">Google Maps</span>
        </a>

        <a
          href={getWhatsAppLink(locale)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 flex-shrink-0 flex items-center justify-center py-3 rounded-full bg-[#25D366] text-white shadow-lg hover:brightness-105 transition-transform active:scale-95"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
