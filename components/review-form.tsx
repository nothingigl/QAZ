"use client";

import React, { useState } from "react";
import { Locale } from "@/content/translations";
import { Send, CheckCircle2, AlertCircle, Star } from "lucide-react";

interface ReviewFormProps {
  locale: Locale;
}

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xrperoqo";

const copy: Record<
  Locale,
  {
    title: string;
    subtitle: string;
    ratingLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    successTitle: string;
    successText: string;
    sendAnother: string;
    errorText: string;
  }
> = {
  ru: {
    title: "Оставить свой отзыв",
    subtitle: "Поделитесь впечатлением — Қазыбек читает каждое сообщение лично.",
    ratingLabel: "Ваша оценка",
    nameLabel: "Ваше имя",
    namePlaceholder: "Например, Айгерим",
    emailLabel: "Ваш email",
    emailPlaceholder: "name@example.com",
    messageLabel: "Ваш отзыв или пожелание",
    messagePlaceholder: "Расскажите, какой кофе пробовали и что запомнилось...",
    submit: "Отправить отзыв",
    sending: "Отправляем...",
    successTitle: "Спасибо за ваш отзыв!",
    successText: "Сообщение отправлено. Нам правда важно ваше мнение.",
    sendAnother: "Написать ещё один отзыв",
    errorText: "Не удалось отправить. Попробуйте ещё раз чуть позже.",
  },
  kk: {
    title: "Өз пікіріңізді қалдырыңыз",
    subtitle: "Әсеріңізбен бөлісіңіз — Қазыбек әрбір хатты өзі оқиды.",
    ratingLabel: "Сіздің бағаңыз",
    nameLabel: "Есіміңіз",
    namePlaceholder: "Мысалы, Әйгерім",
    emailLabel: "Email поштаңыз",
    emailPlaceholder: "name@example.com",
    messageLabel: "Пікіріңіз немесе тілегіңіз",
    messagePlaceholder: "Қандай кофе іштіңіз, не ұнағанын жазып кетіңіз...",
    submit: "Пікір жіберу",
    sending: "Жіберілуде...",
    successTitle: "Пікіріңізге рақмет!",
    successText: "Хабарламаңыз сәтті жіберілді. Сіздің ойыңыз біз үшін маңызды.",
    sendAnother: "Тағы бір пікір жазу",
    errorText: "Жіберу мүмкін болмады. Сәлден кейін қайта көріңіз.",
  },
  en: {
    title: "Leave a review",
    subtitle: "Share your thoughts — Qazybek reads every message personally.",
    ratingLabel: "Your rating",
    nameLabel: "Your name",
    namePlaceholder: "e.g. Aigerim",
    emailLabel: "Your email",
    emailPlaceholder: "name@example.com",
    messageLabel: "Your review or message",
    messagePlaceholder: "Tell us what you ordered and how your visit felt...",
    submit: "Send review",
    sending: "Sending...",
    successTitle: "Thank you for your review!",
    successText: "Your message has been sent. We truly appreciate your feedback.",
    sendAnother: "Write another review",
    errorText: "Something went wrong. Please try again in a moment.",
  },
  tr: {
    title: "Yorumunuzu paylaşın",
    subtitle: "Deneyiminizi yazın — Qazybek her mesajı bizzat okuyor.",
    ratingLabel: "Puanınız",
    nameLabel: "Adınız",
    namePlaceholder: "Örn. Aygerim",
    emailLabel: "E-posta adresiniz",
    emailPlaceholder: "name@example.com",
    messageLabel: "Yorumunuz veya mesajınız",
    messagePlaceholder: "Hangi kahveyi denediniz, ortam nasıldı? Bize yazın...",
    submit: "Yorumu gönder",
    sending: "Gönderiliyor...",
    successTitle: "Yorumunuz için teşekkürler!",
    successText: "Mesajınız ulaştı. Görüşleriniz bizim için çok değerli.",
    sendAnother: "Yeni bir yorum yaz",
    errorText: "Gönderilemedi. Lütfen biraz sonra tekrar deneyin.",
  },
};

export default function ReviewForm({ locale }: ReviewFormProps) {
  const c = copy[locale];
  const [rating, setRating] = useState<number>(5);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        setRating(5);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-[#F5F0E7] p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-gold/30 shadow-sm text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-emerald-900/10 text-emerald-800 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-espresso">{c.successTitle}</h3>
        <p className="text-sm text-espresso/75 leading-relaxed max-w-md mx-auto">
          {c.successText}
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF7F2] border border-[#29241E]/15 hover:border-gold text-xs font-semibold uppercase tracking-wider text-espresso transition-colors"
          >
            {c.sendAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      action={FORMSPREE_ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      className="h-full flex flex-col justify-between bg-[#F5F0E7] p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-gold/30 shadow-sm space-y-4 sm:space-y-5"
    >
      <div>
        <h3 className="text-lg sm:text-xl font-extrabold text-espresso uppercase tracking-tight">
          {c.title}
        </h3>
        <p className="text-[13px] sm:text-sm text-espresso/70 mt-1">
          {c.subtitle}
        </p>
      </div>

      {/* Comfortable Star Rating Touch Targets */}
      <div>
        <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-espresso/65 mb-1.5">
          {c.ratingLabel}
        </span>
        <input type="hidden" name="rating" value={`${rating}/5`} />
        <div className="inline-flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              aria-label={`${star} / 5`}
              className="p-1.5 sm:p-1 rounded-lg transition-transform active:scale-95 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Star
                className={`w-6 h-6 sm:w-5 sm:h-5 transition-colors ${
                  star <= rating
                    ? "fill-gold text-gold"
                    : "text-espresso/25 hover:text-gold/70"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Name & Email (16px text-base on mobile prevents iOS Safari auto-zoom!) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
        <label className="block">
          <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-espresso/65 mb-1.5">
            {c.nameLabel}
          </span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder={c.namePlaceholder}
            className="w-full px-3.5 py-3 rounded-xl bg-[#FAF7F2] border border-[#29241E]/15 text-base sm:text-sm text-espresso placeholder:text-espresso/35 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-colors"
          />
        </label>

        <label className="block">
          <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-espresso/65 mb-1.5">
            {c.emailLabel} *
          </span>
          <input
            type="email"
            name="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder={c.emailPlaceholder}
            className="w-full px-3.5 py-3 rounded-xl bg-[#FAF7F2] border border-[#29241E]/15 text-base sm:text-sm text-espresso placeholder:text-espresso/35 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-colors"
          />
        </label>
      </div>

      {/* Review Message */}
      <label className="block">
        <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-espresso/65 mb-1.5">
          {c.messageLabel} *
        </span>
        <textarea
          name="message"
          rows={3}
          required
          placeholder={c.messagePlaceholder}
          className="w-full px-3.5 py-3 rounded-xl bg-[#FAF7F2] border border-[#29241E]/15 text-base sm:text-sm text-espresso placeholder:text-espresso/35 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-colors resize-none"
        />
      </label>

      {status === "error" && (
        <div className="flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{c.errorText}</span>
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-espresso text-[#FAF7F2] font-semibold text-xs uppercase tracking-wider hover:bg-gold-dark disabled:opacity-60 transition-colors shadow-md"
        >
          <Send className="w-4 h-4 text-gold" />
          <span>{status === "submitting" ? c.sending : c.submit}</span>
        </button>
      </div>
    </form>
  );
}
