import "./globals.css";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { isLocale } from "@/lib/content";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const metadataBase = new URL(configuredSiteUrl && /^https?:\/\//i.test(configuredSiteUrl) ? configuredSiteUrl : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase,
  title: { default: "QAZBEK’S COFFEE", template: "%s · QAZBEK’S COFFEE" },
  description: "QAZBEK’S COFFEE — искусство в каждой чашке.",
  icons: { icon: "/logo.jpg" },
  openGraph: { title: "QAZBEK’S COFFEE", description: "Искусство в каждой чашке", images: ["/logo.jpg"], type: "website" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const value = (await headers()).get("x-site-locale") ?? "ru";
  return <html lang={isLocale(value) ? value : "ru"}><body>{children}</body></html>;
}
