"use client";

import React, { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import type { Locale } from "@/content/translations";

interface LiveStatusProps {
  locale: Locale;
  fallbackLabel: string;
}

const statusCopy: Record<Locale, { open: string; closed: string }> = {
  ru: {
    open: "Открыто сейчас · до 22:00",
    closed: "Откроемся в 08:00 · Ежедневно",
  },
  kk: {
    open: "Қазір ашық · 22:00-ге дейін",
    closed: "08:00-де ашылады · Күн сайын",
  },
  en: {
    open: "Open now · until 22:00",
    closed: "Opens at 08:00 · Daily",
  },
  tr: {
    open: "Şu an açık · 22:00’ye kadar",
    closed: "08:00’de açılır · Her gün",
  },
};

function isAtelierOpen(): boolean {
  // Kazakhstan standard time is UTC+5
  const now = new Date();
  const kzHour = (now.getUTCHours() + 5) % 24;
  return kzHour >= 8 && kzHour < 22;
}

export default function LiveStatus({ locale, fallbackLabel }: LiveStatusProps) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    setOpen(isAtelierOpen());
  }, []);

  const isOpen = open === null ? true : open;
  const label =
    open === null
      ? fallbackLabel
      : isOpen
        ? statusCopy[locale].open
        : statusCopy[locale].closed;

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-semibold tracking-wider transition-colors ${
        isOpen
          ? "bg-emerald-950/5 border-emerald-800/20 text-emerald-900"
          : "bg-gold/10 border-gold/30 text-espresso/80"
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          isOpen ? "bg-emerald-600 animate-pulse" : "bg-gold"
        }`}
      />
      <Clock
        className={`w-3.5 h-3.5 ${isOpen ? "text-emerald-700" : "text-gold"}`}
      />
      <span>{label}</span>
    </div>
  );
}
