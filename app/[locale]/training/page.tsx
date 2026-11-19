import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Locale, translations } from "@/content/translations";
import { siteConfig, getWhatsAppLink } from "@/content/site";
import { ArrowLeft, MessageCircle, Target } from "lucide-react";
import { Instagram } from "@/components/icons";
import Reveal from "@/components/reveal";

interface TrainingPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export function generateStaticParams() {
  return [
    { locale: "ru" },
    { locale: "kk" },
    { locale: "en" },
    { locale: "tr" },
  ];
}

export default async function TrainingPage({ params }: TrainingPageProps) {
  const { locale } = await params;

  if (!["ru", "kk", "en", "tr"].includes(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const t = translations[currentLocale];

  return (
    <article className="pt-20 pb-20 sm:pt-24 md:pt-32 md:pb-24 bg-[#F5F0E7]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
        {/* Back Link */}
        <div className="mb-6 sm:mb-8">
          <Link
            href={`/${currentLocale}`}
            className="inline-flex items-center gap-2 text-xs uppercase font-semibold tracking-wider text-espresso/60 hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.common.backToHome}</span>
          </Link>
        </div>

        {/* Hero + Format: Symmetrical Equal-Height 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 lg:items-stretch mb-12 sm:mb-16 md:mb-20">
          {/* Left Column: Heading + Intro + Format Card + WhatsApp CTA */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="tabular-nums text-xs font-bold text-gold tracking-widest">
                  01
                </span>
                <span className="w-8 h-[1px] bg-gold/50" />
                <span className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-espresso/60">
                  {t.trainingPage.heroTag}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-espresso uppercase leading-[1.06]">
                {t.trainingPage.heroHeadline}
              </h1>

              <p className="text-[15px] sm:text-base lg:text-lg text-espresso/80 leading-relaxed font-normal">
                {t.trainingPage.intro}
              </p>
            </div>

            {/* Integrated Format Feature Box */}
            <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#FAF7F2] border border-gold/25 shadow-sm space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gold-dark text-[11px] sm:text-xs uppercase font-bold tracking-wider">
                  <Target className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>{t.trainingPage.formatBadge}</span>
                </div>
                <h2 className="text-lg sm:text-2xl font-extrabold uppercase text-espresso tracking-tight">
                  {t.trainingPage.formatTitle}
                </h2>
                <p className="text-[13px] sm:text-sm text-espresso/80 leading-relaxed font-normal">
                  {t.trainingPage.formatDesc}
                </p>
              </div>

              <div>
                <a
                  href={getWhatsAppLink(currentLocale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white text-xs uppercase font-bold tracking-wider hover:brightness-105 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.trainingPage.whatsAppButton}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Full-Height Practice Photo matching left column flush */}
          <div className="lg:col-span-5 max-w-md lg:max-w-none mx-auto w-full flex">
            <div className="relative w-full aspect-[4/3] sm:aspect-[4/5] lg:aspect-auto lg:min-h-[440px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-[#E5DDD0] border-2 border-[#FAF7F2]">
              <Image
                src="/images/training/barista-craft.jpg"
                alt={t.trainingPage.photoLabels[2]}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 448px, 480px"
                quality={82}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 text-white">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-gold-light block">
                  {t.trainingTeaser.photoTag}
                </span>
                <p className="text-sm sm:text-base font-bold mt-0.5">
                  {t.trainingPage.photoLabels[2]}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modules Grid: Strictly Symmetrical Equal-Height 2x2 Cards (No duplicate numbers!) */}
        <Reveal>
          <div className="py-10 sm:py-14 border-y border-[#29241E]/10 my-10 sm:my-16">
            <div className="max-w-2xl mb-7 sm:mb-10 space-y-2">
              <div className="flex items-center gap-3">
                <span className="tabular-nums text-xs font-bold text-gold tracking-widest">
                  02
                </span>
                <span className="w-8 h-[1px] bg-gold/50" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-espresso/60">
                  {t.trainingPage.modulesTag}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase text-espresso tracking-tight">
                {t.trainingPage.modulesTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-3.5 sm:gap-5">
              {t.trainingPage.modules.map((mod, index) => {
                const cleanTitle = mod.title.replace(/^\d+\.\s*/, "");
                return (
                  <div
                    key={index}
                    className="p-5 sm:p-7 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm hover:border-gold transition-colors flex flex-col gap-2.5 sm:gap-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gold/15 text-gold-dark tabular-nums text-xs font-extrabold">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-xl font-bold uppercase tracking-tight text-espresso">
                      {cleanTitle}
                    </h3>
                    <p className="text-[13px] sm:text-sm text-espresso/75 leading-relaxed font-normal">
                      {mod.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Visual Proof: Clean Symmetrical 2-Column Equipment Row (Great size on both phone & PC!) */}
        <Reveal>
          <div className="grid grid-cols-2 gap-3 sm:gap-6 my-10 sm:my-16">
            {[
              {
                src: "/images/training/espresso-dial.jpg",
                label: t.trainingPage.photoLabels[0],
              },
              {
                src: "/images/training/flavor-wheel.jpg",
                label: t.trainingPage.photoLabels[1],
              },
            ].map((photo, idx) => (
              <div
                key={idx}
                className="relative aspect-[4/5] sm:aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-[#29241E]/10 bg-[#E5DDD0]"
              >
                <Image
                  src={photo.src}
                  alt={photo.label}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 48vw, 580px"
                  quality={80}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/80 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 text-xs sm:text-base font-bold text-white leading-tight">
                  {photo.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Contact & Consultation Booking Box */}
        <Reveal>
          <div
            className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-[#1B1713] text-[#FAF7F2] shadow-2xl relative overflow-hidden"
            style={{
              backgroundImage:
                "radial-gradient(circle at 18% 20%, rgba(167, 134, 80, 0.16), transparent 50%)",
            }}
          >
            <div className="relative z-10 max-w-2xl mx-auto text-center space-y-4 sm:space-y-6">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-gold block">
                {t.trainingPage.inquiryTag}
              </span>

              <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white">
                {t.trainingPage.inquiryTitle}
              </h2>

              <p className="text-[13px] sm:text-sm text-white/80 leading-relaxed font-normal">
                {t.trainingPage.inquiryNotice}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                <a
                  href={getWhatsAppLink(currentLocale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:brightness-105 transition-all shadow-xl"
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>{t.trainingPage.whatsAppButton}</span>
                </a>

                <a
                  href={siteConfig.instagram.founder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider transition-colors border border-white/20"
                >
                  <Instagram className="w-4 h-4 text-gold" />
                  <span>{t.trainingPage.instaFallback}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
