import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Locale, translations } from "@/content/translations";
import { siteConfig, getWhatsAppLink } from "@/content/site";
import { ArrowLeft, MessageCircle, Sparkles, Target } from "lucide-react";
import { Instagram } from "@/components/icons";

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
    <article className="pt-20 pb-16 sm:pt-24 md:pt-36 md:pb-24 bg-[#F5F0E7]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
        {/* Back Link */}
        <div className="mb-5 sm:mb-8">
          <Link
            href={`/${currentLocale}`}
            className="inline-flex items-center gap-2 text-xs uppercase font-semibold tracking-wider text-espresso/60 hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.common.backToHome}</span>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="max-w-3xl mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-[11px] sm:text-xs uppercase font-bold tracking-widest mb-3 sm:mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.trainingPage.heroTag}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-6xl font-extrabold tracking-tight text-espresso uppercase leading-[1.06] mb-4 sm:mb-6">
            {t.trainingPage.heroHeadline}
          </h1>

          <p className="text-[15px] sm:text-lg text-espresso/80 leading-relaxed font-normal">
            {t.trainingPage.intro}
          </p>
        </div>

        {/* Format Feature Card */}
        <div className="p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-[#FAF7F2] border border-gold/30 shadow-editorial mb-10 sm:mb-16 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-center">
          <div className="md:col-span-8 space-y-2.5 sm:space-y-3">
            <div className="flex items-center gap-2 text-gold-dark text-[11px] sm:text-xs uppercase font-bold tracking-wider">
              <Target className="w-4 h-4 text-gold" />
              <span>{t.trainingPage.formatBadge}</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold uppercase text-espresso tracking-tight">
              {t.trainingPage.formatTitle}
            </h2>
            <p className="text-[14px] sm:text-base text-espresso/80 leading-relaxed font-normal">
              {t.trainingPage.formatDesc}
            </p>
          </div>

          <div className="md:col-span-4 flex justify-start md:justify-end">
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

        {/* Modules Grid */}
        <div className="mb-12 sm:mb-20">
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-gold block mb-1.5">
              {t.trainingPage.modulesTag}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase text-espresso tracking-tight">
              {t.trainingPage.modulesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-6">
            {t.trainingPage.modules.map((mod, index) => (
              <div
                key={index}
                className="p-5 sm:p-7 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm hover:border-gold transition-colors space-y-2 sm:space-y-3"
              >
                <span className="tabular-nums text-xs text-gold font-bold">
                  0{index + 1}
                </span>
                <h3 className="text-base sm:text-xl font-bold uppercase tracking-tight text-espresso">
                  {mod.title}
                </h3>
                <p className="text-[13px] sm:text-sm text-espresso/75 leading-relaxed font-normal">
                  {mod.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Proof: Compact 3-photo row */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-6 mb-12 sm:mb-20">
          {[
            {
              src: "/images/training/espresso-dial.jpg",
              label: t.trainingPage.photoLabels[0],
            },
            {
              src: "/images/training/flavor-wheel.jpg",
              label: t.trainingPage.photoLabels[1],
            },
            {
              src: "/images/training/barista-craft.jpg",
              label: t.trainingPage.photoLabels[2],
            },
          ].map((photo, idx) => (
            <div
              key={idx}
              className="relative aspect-[4/5] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-[#29241E]/10 bg-[#E5DDD0]"
            >
              <Image
                src={photo.src}
                alt={photo.label}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 32vw, 33vw"
                quality={78}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <span className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4 text-[10px] sm:text-sm font-bold text-white leading-tight">
                {photo.label}
              </span>
            </div>
          ))}
        </div>

        {/* Contact & Consultation Booking Box */}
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
      </div>
    </article>
  );
}
