import React from "react";
import { notFound } from "next/navigation";
import { Locale, translations } from "@/content/translations";
import Header from "@/components/header";
import Footer from "@/components/footer";
import MobileCta from "@/components/mobile-cta";

interface LocaleLayoutProps {
  children: React.ReactNode;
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

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!["ru", "kk", "en", "tr"].includes(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;

  return (
    <div className="flex flex-col min-h-screen">
      <Header locale={currentLocale} />
      <main className="flex-1">{children}</main>
      <Footer locale={currentLocale} />
      <MobileCta locale={currentLocale} />
    </div>
  );
}
