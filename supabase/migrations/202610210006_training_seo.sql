alter table public.site_settings
 add column if not exists training_details jsonb not null default '{"program":{"ru":"","kk":"","en":"","tr":""},"duration":{"ru":"","kk":"","en":"","tr":""},"cost":{"ru":"","kk":"","en":"","tr":""},"faq":{"ru":"","kk":"","en":"","tr":""}}'::jsonb,
 add column if not exists og_image_path text,
 add column if not exists og_alt jsonb not null default '{"ru":"","kk":"","en":"","tr":""}'::jsonb;
