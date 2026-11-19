"use client";

import React, { useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { GalleryItem } from "@/content/gallery";
import { Locale, translations } from "@/content/translations";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
  locale: Locale;
}

export default function Lightbox({
  items,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
  locale,
}: LightboxProps) {
  const t = translations[locale];
  const currentItem = items[currentIndex];
  const touchStartX = useRef(0);

  const handlePrev = useCallback(() => {
    onNavigate((currentIndex - 1 + items.length) % items.length);
  }, [currentIndex, items.length, onNavigate]);

  const handleNext = useCallback(() => {
    onNavigate((currentIndex + 1) % items.length);
  }, [currentIndex, items.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  if (!isOpen || !currentItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Photo Lightbox"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Bar: Counter & Close button */}
      <div
        className="absolute top-0 left-0 right-0 z-50 p-4 sm:p-6 flex items-center justify-between text-white/80"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs sm:text-sm tracking-widest text-gold-light">
            [ {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")} ]
          </span>
          <span className="hidden sm:inline text-xs font-mono uppercase text-white/40 tracking-wider">
            · {currentItem.category}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          aria-label={t.common.close}
        >
          <X className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative w-full h-[70vh] sm:h-[80vh] max-w-5xl mx-4 sm:mx-16 flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          key={currentItem.id}
          src={currentItem.src}
          alt={currentItem.alt[locale] || currentItem.alt.ru}
          fill
          className="object-contain select-none"
          sizes="(max-width: 1024px) 100vw, 1100px"
          quality={85}
          priority
        />
      </div>

      {/* Previous Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-white/10 hover:bg-gold/80 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold z-50"
        aria-label={t.common.prev}
      >
        <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7" />
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-white/10 hover:bg-gold/80 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold z-50"
        aria-label={t.common.next}
      >
        <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7" />
      </button>

      {/* Bottom Localized Caption */}
      <div
        className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-black via-black/80 to-transparent text-center z-40"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-white/90 font-medium leading-relaxed">
          {currentItem.caption[locale] || currentItem.caption.ru}
        </p>
      </div>
    </div>
  );
}
