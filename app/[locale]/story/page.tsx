import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  BookOpen,
  Heart,
  Award,
} from "lucide-react";
import { Instagram } from "@/components/icons";

interface StoryPageProps {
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

export default async function StoryPage({ params }: StoryPageProps) {
  const { locale } = await params;

  if (!["ru", "kk", "en", "tr"].includes(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const t = translations[currentLocale];

  return (
    <article className="pt-20 pb-16 sm:pt-24 md:pt-36 md:pb-24 bg-[#F5F0E7]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
        {/* Breadcrumb Navigation */}
        <div className="mb-5 sm:mb-8">
          <Link
            href={`/${currentLocale}`}
            className="inline-flex items-center gap-2 text-xs uppercase font-semibold tracking-wider text-espresso/60 hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.common.backToHome}</span>
          </Link>
        </div>

        {/* Hero Section of Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-16 items-center mb-12 sm:mb-16 md:mb-24">
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-[11px] sm:text-xs uppercase font-bold tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.storyPage.heroTag}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-6xl font-extrabold tracking-tight text-espresso uppercase leading-[1.06]">
              {t.storyPage.heroHeadline}
            </h1>

            <p className="text-[15px] sm:text-lg text-espresso/80 leading-relaxed font-normal">
              {t.storyPage.p1}
            </p>

            <div className="pt-1 flex items-center gap-4">
              <a
                href={siteConfig.instagram.founder}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-espresso text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider hover:bg-gold-dark transition-colors shadow-sm"
              >
                <Instagram className="w-3.5 h-3.5 text-gold" />
                <span>Instagram @barista_kazybek</span>
              </a>
            </div>
          </div>

          {/* Portrait */}
          <div className="lg:col-span-5 max-w-[340px] sm:max-w-md lg:max-w-none mx-auto w-full">
            <div className="relative aspect-square sm:aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-[#E5DDD0] border-2 border-[#FAF7F2]">
              <Image
                src="/images/founder/kazybek-barista.jpg"
                alt={`${siteConfig.founder} — ${t.common.founderRole}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 340px, (max-width: 1024px) 448px, 500px"
                quality={82}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-gold-light">
                  {t.common.brandSubtitle}
                </span>
                <p className="text-sm sm:text-base font-bold mt-0.5 sm:mt-1">
                  {siteConfig.founder} · {t.common.founderRole}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Key Principles */}
        <div className="py-10 sm:py-14 border-y border-[#29241E]/10 my-10 sm:my-16">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-gold block mb-1.5">
              {t.storyPage.principlesTag}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase text-espresso tracking-tight">
              {t.storyPage.principlesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <div className="p-5 sm:p-7 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm space-y-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gold/15 flex items-center justify-center text-gold">
                <Award className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-espresso">
                {t.storyPage.principle1Title}
              </h3>
              <p className="text-[13px] sm:text-sm text-espresso/75 leading-relaxed font-normal">
                {t.storyPage.principle1Desc}
              </p>
            </div>

            <div className="p-5 sm:p-7 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm space-y-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gold/15 flex items-center justify-center text-gold">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-espresso">
                {t.storyPage.principle2Title}
              </h3>
              <p className="text-[13px] sm:text-sm text-espresso/75 leading-relaxed font-normal">
                {t.storyPage.principle2Desc}
              </p>
            </div>

            <div className="p-5 sm:p-7 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm space-y-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gold/15 flex items-center justify-center text-gold">
                <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-espresso">
                {t.storyPage.principle3Title}
              </h3>
              <p className="text-[13px] sm:text-sm text-espresso/75 leading-relaxed font-normal">
                {t.storyPage.principle3Desc}
              </p>
            </div>
          </div>
        </div>

        {/* Narrative Body & Atmospheric Images */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-center my-10 sm:my-16">
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 text-espresso/80 text-[15px] sm:text-lg leading-relaxed font-normal">
            <p>{t.storyPage.p2}</p>
            <p>{t.storyPage.p3}</p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="relative aspect-[4/5] sm:aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-[#29241E]/10 bg-[#E5DDD0]">
              <Image
                src="/images/gallery/06-books-culture.jpg"
                alt="Книги в кофейне"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 48vw, 300px"
                quality={78}
              />
            </div>
            <div className="relative aspect-[4/5] sm:aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-[#29241E]/10 sm:mt-6 bg-[#E5DDD0]">
              <Image
                src="/images/gallery/03-david-bust-coffee.jpg"
                alt="Бюст Давида"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 48vw, 300px"
                quality={78}
              />
            </div>
          </div>
        </div>

        {/* Founder Quote Block */}
        <div
          className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-[#1B1713] text-[#FAF7F2] shadow-2xl relative overflow-hidden my-10 sm:my-16"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 15%, rgba(167, 134, 80, 0.16), transparent 50%)",
          }}
        >
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4 sm:space-y-6">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-gold block">
              {t.storyPage.quoteTitle}
            </span>
            <p className="text-lg sm:text-2xl md:text-3xl font-semibold text-white/95 leading-relaxed">
              {t.storyPage.quoteText}
            </p>
            <div className="pt-1">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-gold-light">
                — {siteConfig.founder}, {t.common.founderRole}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom CTA to Training */}
        <div className="text-center pt-4">
          <Link
            href={`/${currentLocale}/training`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-xs uppercase tracking-wider hover:bg-gold-dark transition-colors duration-300 shadow-md group"
          >
            <span>{t.storyPage.ctaTraining}</span>
            <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}
