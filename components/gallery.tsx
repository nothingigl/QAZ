"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { galleryItems, GalleryItem } from "@/content/gallery";
import { Locale, translations } from "@/content/translations";
import { Maximize2, Layers } from "lucide-react";
import Lightbox from "./lightbox";

interface GalleryProps {
  locale: Locale;
}

export default function Gallery({ locale }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [showAll, setShowAll] = useState<boolean>(false);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [currentIdx, setCurrentIdx] = useState<number>(0);

  const t = translations[locale];

  const categoryLabels: Record<string, string> = {
    drinks: t.gallery.filterDrinks,
    craft: t.gallery.filterCraft,
    space: t.gallery.filterSpace,
    culture: t.gallery.filterCulture,
    founder: t.common.founderName,
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: galleryItems.length };
    for (const item of galleryItems) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const displayItems = useMemo(() => {
    if (activeCategory === "all" && !showAll) {
      return galleryItems.filter((i) => i.featured);
    }
    if (activeCategory === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, showAll]);

  const openLightbox = (item: GalleryItem) => {
    const idx = displayItems.findIndex((i) => i.id === item.id);
    setCurrentIdx(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
  };

  const categories = [
    { key: "all", label: t.gallery.filterAll },
    { key: "drinks", label: t.gallery.filterDrinks },
    { key: "craft", label: t.gallery.filterCraft },
    { key: "space", label: t.gallery.filterSpace },
    { key: "culture", label: t.gallery.filterCulture },
  ];

  // Featured 6 -> 3x2 symmetrical grid on desktop (2x3 on phone)
  // All 16 -> 4x4 symmetrical grid on desktop (2x8 on phone)
  const isExpandedAll = showAll && activeCategory === "all";
  const gridColsClass = isExpandedAll
    ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
    : "grid-cols-2 md:grid-cols-3";

  return (
    <section
      id="gallery"
      className="cv-auto py-12 sm:py-16 md:py-24 bg-[#F5F0E7] border-t border-[#29241E]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-5 md:mb-6">
          <span className="tabular-nums text-xs font-bold text-gold tracking-widest">
            {t.gallery.sectionNum}
          </span>
          <span className="w-8 h-[1px] bg-gold/50" />
          <span className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-espresso/60">
            {t.gallery.sectionTag}
          </span>
        </div>

        {/* Section Heading & Symmetrically Aligned Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8 mb-7 md:mb-10">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-4xl md:text-[2.65rem] font-extrabold tracking-tight text-espresso uppercase leading-[1.08]">
              {t.gallery.headline}
            </h2>
            <p className="mt-2 sm:mt-3 text-[14px] sm:text-base text-espresso/75 font-normal leading-relaxed">
              {t.gallery.subheadline}
            </p>
          </div>

          {/* Single-row horizontal scroll on phone, clean right-aligned row on desktop */}
          <div className="flex lg:flex-wrap lg:justify-end items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1 lg:mx-0 lg:px-0 lg:pb-0">
            {categories.map((c) => {
              const isActive = activeCategory === c.key;
              const count = categoryCounts[c.key] ?? 0;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => {
                    setActiveCategory(c.key);
                    if (c.key !== "all") setShowAll(true);
                  }}
                  className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${
                    isActive
                      ? "bg-espresso text-[#FAF7F2] shadow-sm"
                      : "bg-[#FAF7F2] text-espresso/75 hover:text-espresso hover:bg-cream-200 border border-[#29241E]/10"
                  }`}
                >
                  <span>{c.label}</span>
                  <span
                    className={`tabular-nums text-[10px] sm:text-[11px] font-medium ${
                      isActive ? "text-gold-light" : "text-espresso/40"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Strictly Symmetrical Gallery Grid */}
        <div className={`grid ${gridColsClass} gap-2.5 sm:gap-4 md:gap-5`}>
          {displayItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(item)}
              className="group relative text-left rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer bg-[#E5DDD0] shadow-editorial hover:shadow-editorial-hover transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold aspect-[4/5]"
            >
              <Image
                src={item.src}
                alt={item.alt[locale] || item.alt.ru}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                sizes={
                  isExpandedAll
                    ? "(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
                    : "(max-width: 640px) 48vw, 32vw"
                }
                quality={78}
              />

              {/* Hover Gradient (Desktop) / Subtle Bottom Gradient (Mobile) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="md:hidden absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

              {/* Expand Icon (Desktop Hover) */}
              <div className="hidden md:block absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                <div className="p-2 rounded-full bg-black/55 text-white border border-white/20">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-4 md:p-5 text-white z-10 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-[opacity,transform] duration-300">
                <span className="text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase text-gold-light block mb-0.5 truncate">
                  {categoryLabels[item.category] || item.category}
                </span>
                <p className="text-[11px] sm:text-xs md:text-sm font-semibold leading-tight sm:leading-snug line-clamp-2">
                  {item.caption[locale] || item.caption.ru}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Toggle Expand / Collapse */}
        {activeCategory === "all" && (
          <div className="mt-8 sm:mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 hover:border-gold text-espresso hover:text-gold text-xs font-semibold uppercase tracking-wider transition-colors duration-200 shadow-sm"
            >
              <Layers className="w-4 h-4 text-gold" />
              <span>
                {showAll
                  ? t.common.showLessPhotos
                  : `${t.common.viewAllPhotos} (${galleryItems.length})`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        items={displayItems}
        currentIndex={currentIdx}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIdx) => setCurrentIdx(newIdx)}
        locale={locale}
      />
    </section>
  );
}
