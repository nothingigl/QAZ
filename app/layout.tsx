import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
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
    <html lang="ru" className={`${manrope.variable} ${playfair.variable}`}>
      <body className="antialiased selection:bg-gold/30 selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
