import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Heart,
  Award,
  Compass,
  MapPin,
} from "lucide-react";
import { Instagram } from "@/components/icons";
import Reveal from "@/components/reveal";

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
    <article className="pt-20 pb-20 sm:pt-24 md:pt-32 md:pb-24 bg-[#F5F0E7]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12">
        {/* Breadcrumb Navigation */}
        <div className="mb-6 sm:mb-8">
          <Link
            href={`/${currentLocale}`}
            className="inline-flex items-center gap-2 text-xs uppercase font-semibold tracking-wider text-espresso/60 hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.common.backToHome}</span>
          </Link>
        </div>

        {/* Hero Section: Symmetrical Equal-Height 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 lg:items-stretch mb-12 sm:mb-16 md:mb-20">
          {/* Left Column: Tag + Headline + Opening Story + Actions anchored flush */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3">
                <span className="tabular-nums text-xs font-bold text-gold tracking-widest">
                  01
                </span>
                <span className="w-8 h-[1px] bg-gold/50" />
                <span className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-espresso/60">
                  {t.storyPage.heroTag}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-espresso uppercase leading-[1.06]">
                {t.storyPage.heroHeadline}
              </h1>

              <p className="text-[15px] sm:text-base lg:text-lg text-espresso/80 leading-relaxed font-normal">
                {t.storyPage.p1}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href={siteConfig.instagram.founder}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 rounded-full bg-espresso text-[#FAF7F2] text-[11px] sm:text-xs font-semibold uppercase tracking-wider hover:bg-gold-dark transition-colors shadow-sm"
              >
                <Instagram className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="truncate">@barista_kazybek</span>
              </a>

              <a
                href={siteConfig.twoGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 text-espresso text-[11px] sm:text-xs font-semibold uppercase tracking-wider hover:border-gold hover:text-gold transition-colors"
              >
                <Compass className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="truncate">{t.hero.ctaRoute}</span>
              </a>

              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 text-espresso text-[11px] sm:text-xs font-semibold uppercase tracking-wider hover:border-gold hover:text-gold transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="truncate">{t.hero.ctaGoogleMaps}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Portrait matches left column height flush top-to-bottom */}
          <div className="lg:col-span-5 max-w-[360px] sm:max-w-md lg:max-w-none mx-auto w-full flex">
            <div className="relative w-full aspect-square sm:aspect-[4/5] lg:aspect-auto lg:min-h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-[#E5DDD0] border-2 border-[#FAF7F2]">
              <Image
                src="/images/founder/kazybek-barista.jpg"
                alt={`${siteConfig.founder} — ${t.common.founderRole}`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 360px, (max-width: 1024px) 448px, 480px"
                quality={82}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 text-white">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-gold-light">
                  {t.common.brandSubtitle}
                </span>
                <p className="text-sm sm:text-base font-bold mt-0.5">
                  {siteConfig.founder} · {t.common.founderRole}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Key Principles: Strictly Equal-Height 3-Column Row */}
        <Reveal>
          <div className="py-10 sm:py-14 border-y border-[#29241E]/10 my-10 sm:my-16">
            <div className="max-w-2xl mb-7 sm:mb-10 space-y-2">
              <div className="flex items-center gap-3">
                <span className="tabular-nums text-xs font-bold text-gold tracking-widest">
                  02
                </span>
                <span className="w-8 h-[1px] bg-gold/50" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-espresso/60">
                  {t.storyPage.principlesTag}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase text-espresso tracking-tight">
                {t.storyPage.principlesHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr gap-4 sm:gap-6">
              {[
                {
                  icon: Award,
                  title: t.storyPage.principle1Title,
                  desc: t.storyPage.principle1Desc,
                },
                {
                  icon: Heart,
                  title: t.storyPage.principle2Title,
                  desc: t.storyPage.principle2Desc,
                },
                {
                  icon: BookOpen,
                  title: t.storyPage.principle3Title,
                  desc: t.storyPage.principle3Desc,
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 sm:p-7 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm flex flex-col gap-3"
                  >
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gold/15 flex items-center justify-center text-gold flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-espresso">
                      {item.title}
                    </h3>
                    <p className="text-[13px] sm:text-sm text-espresso/75 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Narrative Body & 2 Symmetrical Flush Photos (Zero stagger!) */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 lg:items-stretch my-10 sm:my-16">
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#FAF7F2] border border-[#29241E]/8 flex flex-col justify-center space-y-4 sm:space-y-5 text-espresso/85 text-[14px] sm:text-base lg:text-[17px] leading-relaxed font-normal">
              <p>{t.storyPage.p2}</p>
              <p>{t.storyPage.p3}</p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-5">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-[#29241E]/10 bg-[#E5DDD0]">
                <Image
                  src="/images/gallery/06-books-culture.jpg"
                  alt="Книги в кофейне"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 48vw, 320px"
                  quality={78}
                />
              </div>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-[#29241E]/10 bg-[#E5DDD0]">
                <Image
                  src="/images/gallery/03-david-bust-coffee.jpg"
                  alt="Бюст Давида"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 48vw, 320px"
                  quality={78}
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Founder Quote Block + Clean Symmetrical CTA */}
        <Reveal>
          <div
            className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-[#1B1713] text-[#FAF7F2] shadow-2xl relative overflow-hidden mt-10 sm:mt-16"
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
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-gold-light">
                — {siteConfig.founder}, {t.common.founderRole}
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                <Link
                  href={`/${currentLocale}/training`}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gold hover:bg-gold-light text-espresso font-bold text-xs uppercase tracking-wider transition-colors shadow-md group"
                >
                  <span>{t.storyPage.ctaTraining}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href={`/${currentLocale}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider transition-colors border border-white/15"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-gold" />
                  <span>{t.common.backToHome}</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
