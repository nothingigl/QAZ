export const locales = ["ru", "kk", "en", "tr"] as const;
export type Locale = (typeof locales)[number];
export type Text = { ru: string } & Partial<Record<Exclude<Locale,"ru">,string>>;
export type Page = "home" | "menu" | "founder" | "training" | "contact";
export interface Photo { src: string; alt: Text; position?: string }
export interface Drink { name: Text; description: Text; photo: Photo; price?: number; featured?: boolean }
export interface Review { author: string; text: Text; source: string; url: string; date?: string; rating?: number }
