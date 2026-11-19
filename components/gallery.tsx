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

  return (
    <section
      id="gallery"
      className="cv-auto py-20 md:py-32 bg-[#F5F0E7] border-t border-[#29241E]/10"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="tabular-nums text-xs font-bold text-gold tracking-widest">
            {t.gallery.sectionNum}
          </span>
          <span className="w-8 h-[1px] bg-gold/50" />
          <span className="text-xs uppercase font-bold tracking-widest text-espresso/60">
            {t.gallery.sectionTag}
          </span>
        </div>

        {/* Section Heading & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold tracking-tight text-espresso uppercase leading-[1.08]">
              {t.gallery.headline}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-espresso/75 max-w-xl font-normal">
              {t.gallery.subheadline}
            </p>
          </div>

          {/* Interactive Filter Pills with Counts */}
          <div className="flex flex-wrap items-center gap-2">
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
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${
                    isActive
                      ? "bg-espresso text-[#FAF7F2] shadow-sm"
                      : "bg-[#FAF7F2] text-espresso/75 hover:text-espresso hover:bg-cream-200 border border-[#29241E]/10"
                  }`}
                >
                  <span>{c.label}</span>
                  <span
                    className={`tabular-nums text-[11px] font-medium ${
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

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-4 md:gap-6">
          {displayItems.map((item) => {
            const spanClass =
              !showAll && activeCategory === "all"
                ? item.gridSpan || "col-span-2 md:col-span-4"
                : "col-span-1 md:col-span-4";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => openLightbox(item)}
                className={`group relative text-left rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer bg-[#E5DDD0] shadow-editorial hover:shadow-editorial-hover transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${spanClass} aspect-[4/5] sm:aspect-auto sm:min-h-[280px] md:min-h-[340px]`}
              >
                <Image
                  src={item.src}
                  alt={item.alt[locale] || item.alt.ru}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 420px"
                  quality={75}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="md:hidden absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                  <div className="p-2 rounded-full bg-black/55 text-white border border-white/20">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5 text-white z-10 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-[opacity,transform] duration-300">
                  <span className="text-[10px] font-semibold tracking-wider uppercase text-gold-light block mb-0.5">
                    {categoryLabels[item.category] || item.category}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold leading-snug line-clamp-2">
                    {item.caption[locale] || item.caption.ru}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Toggle Expand / Collapse 22 Photos */}
        {activeCategory === "all" && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 hover:border-gold text-espresso hover:text-gold text-xs font-semibold uppercase tracking-wider transition-colors duration-200 shadow-sm"
            >
              <Layers className="w-4 h-4 text-gold" />
              <span>
                {showAll ? t.common.showLessPhotos : t.common.viewAllPhotos}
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
