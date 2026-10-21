export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];
export type Locale = "ru" | "kk" | "en" | "tr";
export type LocalizedText = Record<Locale, string>;
export type MenuCategory = "coffee" | "tea" | "dessert";

export type BlockKey = "founder"|"drinks"|"gallery"|"training"|"reviews"|"contact";
export type BlockSettings = Record<BlockKey,{title:LocalizedText;enabled:boolean;order:number}>;
export type PageSeo = Record<"home"|"founder"|"training"|"menu"|"contact",{title:LocalizedText;description:LocalizedText}>;
export type SiteSettings = {
  training_details: Record<"program"|"duration"|"cost"|"faq",LocalizedText>;
  og_image_path: string|null;
  og_alt: LocalizedText;
  blocks: BlockSettings;
  page_seo: PageSeo;
  latitude: number|null;
  longitude: number|null;
  id: number;
  address: string;
  hours: string;
  phone: string;
  whatsapp: string;
  map_url: string;
  instagram_url: string;
  founder_instagram_url: string;
  slogan: LocalizedText;
  story: LocalizedText;
  hero_description: LocalizedText;
  hero_image_path: string | null;
  hero_alt: LocalizedText;
  founder_image_path: string | null;
  founder_alt: LocalizedText;
  training_title: LocalizedText;
  training_body: LocalizedText;
  training_image_path: string | null;
  training_alt: LocalizedText;
  seo_title: LocalizedText;
  seo_description: LocalizedText;
  updated_at: string;
};

export type MenuItem = {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number | null;
  category: MenuCategory;
  image_path: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type GalleryItem = {
  id: string;
  image_path: string;
  alt: LocalizedText;
  caption: LocalizedText;
  is_published: boolean;
  sort_order: number;
  created_at: string;
};

export type Review = {
  id: string;
  author: string;
  text: LocalizedText;
  source: string;
  source_url: string;
  reviewed_on: string | null;
  rating: number | null;
  is_published: boolean;
  sort_order: number;
  created_at: string;
};

type Table<Row, Insert, Update = Partial<Insert>> = { Row: Row; Insert: Insert; Update: Update; Relationships: [] };
export type Database = { public: { Tables: {
  admin_users: Table<{ user_id: string; created_at: string }, { user_id: string; created_at?: string }>;
  site_settings: Table<SiteSettings, Omit<SiteSettings, "updated_at"> & { updated_at?: string }, Partial<Omit<SiteSettings, "id">>>;
  menu_items: Table<MenuItem, Omit<MenuItem, "id" | "created_at" | "updated_at"> & { id?: string; created_at?: string; updated_at?: string }, Partial<Omit<MenuItem, "id" | "created_at">>>;
  gallery_items: Table<GalleryItem, Omit<GalleryItem, "id" | "created_at"> & { id?: string; created_at?: string }>;
  reviews: Table<Review, Omit<Review, "id" | "created_at"> & { id?: string; created_at?: string }>;
}; Views: { [_ in never]: never }; Functions: { move_content:{Args:{table_name:string;target_id:string;direction:number};Returns:undefined}; is_admin: { Args: { [_ in never]: never }; Returns: boolean } }; Enums: { [_ in never]: never }; CompositeTypes: { [_ in never]: never } } };
