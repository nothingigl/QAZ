import type { Metadata } from "next";
import { Golos_Text } from "next/font/google";
import "./globals.css";

const golos = Golos_Text({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-golos",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://qazbekscoffee.kz"),
  title: "QAZBEK’S COFFEE · Искусство в каждой чашке",
  description:
    "Уютная независимая кофейня в Казахстане. Основана в 2024 году бариста Қазыбеком. Спешелти кофе, живая атмосфера и индивидуальное обучение за барной стойкой.",
  keywords: [
    "Qazbek's Coffee",
    "Казыбек кофе",
    "кофейня Туркестан",
    "кофейня Казахстан",
    "спешелти кофе",
    "обучение бариста",
    "латте арт",
    "2GIS",
    "Google Maps",
  ],
  authors: [{ name: "Қазыбек" }],
  openGraph: {
    title: "QAZBEK’S COFFEE · Кофейня Қазыбека",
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
    <html lang="ru" className={golos.variable}>
      <body className="font-sans antialiased selection:bg-gold/30 selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
