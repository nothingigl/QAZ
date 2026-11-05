"use client";

import React, { useState } from "react";
import Image from "next/image";
import { galleryItems, GalleryItem } from "@/content/gallery";
import { Locale, translations } from "@/content/translations";
import { Sparkles, Maximize2, Layers } from "lucide-react";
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

  // Filter items
  const filtered = galleryItems.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  // Display subset: either first 6 featured (if !showAll and category === all) or filtered
  const displayItems = showAll || activeCategory !== "all"
    ? filtered
    : galleryItems.filter((i) => i.featured);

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
    <section id="gallery" className="py-24 md:py-36 bg-[#F5F0E7] border-t border-[#29241E]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs font-bold text-gold tracking-widest">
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
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-espresso uppercase leading-[1.05]">
              {t.gallery.headline}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-espresso/70 max-w-xl">
              {t.gallery.subheadline}
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => {
                  setActiveCategory(c.key);
                  if (c.key !== "all") setShowAll(true);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                  activeCategory === c.key
                    ? "bg-espresso text-[#FAF7F2] shadow-sm"
                    : "bg-[#FAF7F2] text-espresso/70 hover:text-espresso hover:bg-cream-200 border border-[#29241E]/10"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-4 md:gap-6">
          {displayItems.map((item, index) => {
            // Apply asymmetric spans for initial 6 featured items on desktop
            const spanClass = (!showAll && activeCategory === "all")
              ? item.gridSpan || "col-span-2 md:col-span-4"
              : "col-span-1 md:col-span-4";

            return (
              <div
                key={item.id}
                onClick={() => openLightbox(item)}
                className={`group relative rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer bg-espresso-black shadow-editorial hover:shadow-editorial-hover transition-all duration-500 ${spanClass} aspect-[4/5] sm:aspect-auto sm:min-h-[280px] md:min-h-[340px]`}
              >
                {/* Photo with subtle desktop desaturation resting state */}
                <Image
                  src={item.src}
                  alt={item.alt[locale] || item.alt.ru}
                  fill
                  className="object-cover transition-all duration-700 md:saturate-[0.92] group-hover:saturate-100 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px"
                />

                {/* Gentle Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Mobile permanent subtle bottom gradient */}
                <div className="md:hidden absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Top Corner Badge */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <div className="p-2 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/20">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Bottom Caption on Hover (Desktop) / Touch (Mobile) */}
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5 text-white z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-gold-light block mb-0.5">
                    {item.category}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold leading-snug line-clamp-2">
                    {item.caption[locale] || item.caption.ru}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Toggle Expand / Collapse 22 Photos */}
        {activeCategory === "all" && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 hover:border-gold text-espresso hover:text-gold text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-sm"
            >
              <Layers className="w-4 h-4 text-gold" />
              <span>{showAll ? t.common.showLessPhotos : t.common.viewAllPhotos}</span>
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
