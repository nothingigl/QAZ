import React from "react";
import { notFound } from "next/navigation";
import { Locale } from "@/content/translations";
import Hero from "@/components/hero";
import Founder from "@/components/founder";
import Culture from "@/components/culture";
import Gallery from "@/components/gallery";
import TrainingTeaser from "@/components/training-teaser";
import Reviews from "@/components/reviews";
import Contacts from "@/components/contacts";

interface PageProps {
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

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;

  if (!["ru", "kk", "en", "tr"].includes(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;

  return (
    <>
      <Hero locale={currentLocale} />
      <Founder locale={currentLocale} />
      <Culture locale={currentLocale} />
      <Gallery locale={currentLocale} />
      <TrainingTeaser locale={currentLocale} />
      <Reviews locale={currentLocale} />
      <Contacts locale={currentLocale} />
    </>
  );
}
