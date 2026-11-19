import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://qazbekscoffee.kz"),
  title: "QAZBEK’S COFFEE · Искусство в каждой чашке",
  description:
    "Независимое кофейное ателье в Казахстане. Основано в 2024 году шеф-бариста Қазыбеком. Спешелти кофе, классическая культура и индивидуальное обучение.",
  keywords: [
    "Qazbek's Coffee",
    "Казыбек кофе",
    "кофейня Казахстан",
    "спешелти кофе",
    "обучение бариста",
    "лате арт",
    "2GIS",
  ],
  authors: [{ name: "Қазыбек" }],
  openGraph: {
    title: "QAZBEK’S COFFEE · Кофейное ателье",
    description:
      "Искусство в каждой чашке. Основано в 2024 году бариста Қазыбеком.",
    url: "https://qazbekscoffee.kz",
    siteName: "QAZBEK’S COFFEE",
    images: [
      {
        url: "/images/hero/hero-latte-art.jpg",
        width: 1200,
        height: 630,
        alt: "QAZBEK'S COFFEE",
      },
    ],
    locale: "ru_RU",
    type: "website",
  },
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="antialiased selection:bg-gold/30 selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
