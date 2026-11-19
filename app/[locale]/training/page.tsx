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

const formatBadges: Record<Locale, string> = {
  ru: "100% ПРАКТИЧЕСКИЙ ФОРМАТ",
  kk: "100% ПРАКТИКАЛЫҚ ФОРМАТ",
  en: "100% HANDS-ON PRACTICE",
  tr: "%100 PRATİK EĞİTİM FORMATI",
};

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
    <article className="pt-28 md:pt-36 pb-24 bg-[#F5F0E7]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href={`/${currentLocale}`}
            className="inline-flex items-center gap-2 text-xs uppercase font-mono tracking-wider text-espresso/60 hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.common.backToHome}</span>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-xs font-mono uppercase font-bold tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.trainingPage.heroTag}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-espresso uppercase leading-[1.06] mb-6">
            {t.trainingPage.heroHeadline}
          </h1>

          <p className="text-lg text-espresso/80 leading-relaxed font-normal">
            {t.trainingPage.intro}
          </p>
        </div>

        {/* Format Feature Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#FAF7F2] border border-gold/30 shadow-editorial mb-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-2 text-gold font-mono text-xs uppercase font-bold tracking-wider">
              <Target className="w-4 h-4" />
              <span>{formatBadges[currentLocale]}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-espresso tracking-tight">
              {t.trainingPage.formatTitle}
            </h2>
            <p className="text-sm sm:text-base text-espresso/80 leading-relaxed">
              {t.trainingPage.formatDesc}
            </p>
          </div>

          <div className="md:col-span-4 flex justify-start md:justify-end">
            <a
              href={getWhatsAppLink(currentLocale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#25D366] text-white text-xs uppercase font-bold tracking-wider hover:brightness-105 transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.trainingPage.whatsAppButton}</span>
            </a>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-gold block mb-2">
              CURRICULUM
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-espresso tracking-tight">
              {t.trainingPage.modulesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {t.trainingPage.modules.map((mod, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm hover:border-gold transition-colors space-y-3"
              >
                <span className="text-xs font-mono text-gold font-bold">
                  MODULE 0{index + 1}
                </span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-espresso">
                  {mod.title}
                </h3>
                <p className="text-xs sm:text-sm text-espresso/70 leading-relaxed">
                  {mod.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Proof: Photos of Equipment & Flavor Wheel */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-[#29241E]/10 bg-[#E5DDD0]">
            <Image
              src="/images/training/espresso-dial.jpg"
              alt="Настройка эспрессо машины"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
              quality={78}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-4 left-4 text-xs font-mono uppercase text-white font-bold">
              Commercial Machinery
            </span>
          </div>

          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-[#29241E]/10 bg-[#E5DDD0]">
            <Image
              src="/images/training/flavor-wheel.jpg"
              alt="Колесо вкусов SCA"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
              quality={78}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-4 left-4 text-xs font-mono uppercase text-white font-bold">
              SCA Sensory Wheel
            </span>
          </div>

          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-[#29241E]/10 bg-[#E5DDD0]">
            <Image
              src="/images/training/barista-craft.jpg"
              alt="Ручное заваривание"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
              quality={78}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-4 left-4 text-xs font-mono uppercase text-white font-bold">
              V60 Craft Mastery
            </span>
          </div>
        </div>

        {/* Contact & Consultation Booking Box */}
        <div
          className="p-8 sm:p-12 rounded-3xl bg-[#1B1713] text-[#FAF7F2] shadow-2xl relative overflow-hidden"
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 20%, rgba(167, 134, 80, 0.16), transparent 50%)",
          }}
        >
          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-gold block">
              DIRECT INQUIRY
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-white">
              {t.trainingPage.inquiryTitle}
            </h2>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
              {t.trainingPage.inquiryNotice}
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href={getWhatsAppLink(currentLocale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:brightness-105 transition-all shadow-xl"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t.trainingPage.whatsAppButton}</span>
              </a>

              <a
                href={siteConfig.instagram.founder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider transition-colors border border-white/20"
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
