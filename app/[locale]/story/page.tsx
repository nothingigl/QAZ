import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Locale, translations } from "@/content/translations";
import { siteConfig } from "@/content/site";
import { ArrowLeft, ArrowRight, Sparkles, BookOpen, Heart, Award } from "lucide-react";
import { Instagram } from "@/components/icons";

interface StoryPageProps {
  params: Promise<{
    locale: string;
  }>;
}

const storyExtras: Record<
  Locale,
  { founderRole: string; principlesHeading: string; baristaTitle: string }
> = {
  ru: {
    founderRole: "Қазыбек · Основатель и шеф-бариста",
    principlesHeading: "Три принципа QAZBEK’S COFFEE",
    baristaTitle: "шеф-бариста",
  },
  kk: {
    founderRole: "Қазыбек · Негізін қалаушы және бас бариста",
    principlesHeading: "QAZBEK’S COFFEE үш қағидасы",
    baristaTitle: "бас бариста",
  },
  en: {
    founderRole: "Qazybek · Founder & Head Barista",
    principlesHeading: "Three Principles of QAZBEK’S COFFEE",
    baristaTitle: "Head Barista",
  },
  tr: {
    founderRole: "Qazybek · Kurucu ve Baş Barista",
    principlesHeading: "QAZBEK’S COFFEE’nin Üç İlkesi",
    baristaTitle: "Baş Barista",
  },
};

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
  const extra = storyExtras[currentLocale];

  return (
    <article className="pt-28 md:pt-36 pb-24 bg-[#F5F0E7]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Breadcrumb Navigation */}
        <div className="mb-8">
          <Link
            href={`/${currentLocale}`}
            className="inline-flex items-center gap-2 text-xs uppercase font-mono tracking-wider text-espresso/60 hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.common.backToHome}</span>
          </Link>
        </div>

        {/* Hero Section of Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20 md:mb-28">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-xs font-mono uppercase font-bold tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.storyPage.heroTag}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-espresso uppercase leading-[1.06]">
              {t.storyPage.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-espresso/80 leading-relaxed font-normal">
              {t.storyPage.p1}
            </p>

            <div className="pt-2 flex items-center gap-4">
              <a
                href={siteConfig.instagram.founder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-espresso text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider hover:bg-gold-dark transition-colors shadow-sm"
              >
                <Instagram className="w-3.5 h-3.5 text-gold" />
                <span>Instagram @barista_kazybek</span>
              </a>
            </div>
          </div>

          {/* Dominant Real Photograph of Қазыбек */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-[#E5DDD0] border-2 border-[#FAF7F2]">
              <Image
                src="/images/founder/kazybek-barista.jpg"
                alt="Қазыбек — основатель QAZBEK'S COFFEE"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 500px"
                quality={82}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] font-mono tracking-widest uppercase text-gold-light">
                  ATELIER KAZAKHSTAN · EST. 2024
                </span>
                <p className="text-sm font-bold mt-1">{extra.founderRole}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Narrative Chapters: 3 Key Principles */}
        <div className="py-16 border-y border-[#29241E]/10 my-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-gold block mb-2">
              FOUNDING ETHOS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-espresso tracking-tight">
              {extra.principlesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center text-gold">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-tight text-espresso">
                {t.storyPage.principle1Title}
              </h3>
              <p className="text-xs sm:text-sm text-espresso/70 leading-relaxed">
                {t.storyPage.principle1Desc}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center text-gold">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-tight text-espresso">
                {t.storyPage.principle2Title}
              </h3>
              <p className="text-xs sm:text-sm text-espresso/70 leading-relaxed">
                {t.storyPage.principle2Desc}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#FAF7F2] border border-gold/20 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center text-gold">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-tight text-espresso">
                {t.storyPage.principle3Title}
              </h3>
              <p className="text-xs sm:text-sm text-espresso/70 leading-relaxed">
                {t.storyPage.principle3Desc}
              </p>
            </div>
          </div>
        </div>

        {/* Narrative Body & Atmospheric Images */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-16">
          <div className="lg:col-span-6 space-y-6 text-espresso/80 text-base sm:text-lg leading-relaxed">
            <p>{t.storyPage.p2}</p>
            <p>{t.storyPage.p3}</p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-[#29241E]/10 bg-[#E5DDD0]">
              <Image
                src="/images/gallery/06-books-culture.jpg"
                alt="Книги в кофейне"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 300px"
                quality={78}
              />
            </div>
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-[#29241E]/10 mt-6 bg-[#E5DDD0]">
              <Image
                src="/images/gallery/03-david-bust-coffee.jpg"
                alt="Бюст Давида"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 300px"
                quality={78}
              />
            </div>
          </div>
        </div>

        {/* Founder Manifesto Quote Block */}
        <div
          className="p-8 sm:p-12 rounded-3xl bg-[#1B1713] text-[#FAF7F2] shadow-2xl relative overflow-hidden my-16"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 15%, rgba(167, 134, 80, 0.16), transparent 50%)",
          }}
        >
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-gold block">
              {t.storyPage.quoteTitle}
            </span>
            <p className="text-xl sm:text-2xl md:text-3xl font-serif italic text-white/95 leading-relaxed">
              {t.storyPage.quoteText}
            </p>
            <div className="pt-2">
              <span className="text-xs font-mono uppercase tracking-widest text-gold-light">
                — {siteConfig.founder}, {extra.baristaTitle}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom CTA to Training */}
        <div className="text-center pt-8">
          <Link
            href={`/${currentLocale}/training`}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-xs uppercase tracking-widest hover:bg-gold-dark transition-colors duration-300 shadow-md group"
          >
            <span>{t.storyPage.ctaTraining}</span>
            <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}
