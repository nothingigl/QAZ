alter table public.site_settings
  add column if not exists whatsapp text not null default '',
  add column if not exists hero_description jsonb not null default '{"ru":"","kk":"","en":"","tr":""}'::jsonb,
  add column if not exists hero_image_path text,
  add column if not exists hero_alt jsonb not null default '{"ru":"","kk":"","en":"","tr":""}'::jsonb,
  add column if not exists founder_image_path text,
  add column if not exists founder_alt jsonb not null default '{"ru":"","kk":"","en":"","tr":""}'::jsonb,
  add column if not exists training_title jsonb not null default '{"ru":"Обучение профессии бариста","kk":"","en":"","tr":""}'::jsonb,
  add column if not exists training_body jsonb not null default '{"ru":"Қазыбек обучает молодых людей профессии бариста. Подробности обучения публикуются только после подтверждения.","kk":"","en":"","tr":""}'::jsonb,
  add column if not exists training_image_path text,
  add column if not exists training_alt jsonb not null default '{"ru":"","kk":"","en":"","tr":""}'::jsonb,
  add column if not exists seo_title jsonb not null default '{"ru":"QAZBEK’S COFFEE","kk":"","en":"","tr":""}'::jsonb,
  add column if not exists seo_description jsonb not null default '{"ru":"QAZBEK’S COFFEE — искусство в каждой чашке.","kk":"","en":"","tr":""}'::jsonb;

update public.site_settings
set hero_description = jsonb_set(hero_description, '{ru}', '"Классические напитки, точность приготовления и человеческое отношение."')
where id = 1 and coalesce(hero_description->>'ru', '') = '';

alter table public.menu_items alter column price drop not null;
alter table public.menu_items add column if not exists is_featured boolean not null default false;

create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  image_path text not null,
  alt jsonb not null default '{"ru":"","kk":"","en":"","tr":""}'::jsonb check (jsonb_typeof(alt) = 'object' and length(trim(alt->>'ru')) > 0),
  caption jsonb not null default '{"ru":"","kk":"","en":"","tr":""}'::jsonb check (jsonb_typeof(caption) = 'object'),
  is_published boolean not null default false,
  sort_order integer not null default 0 check (sort_order between 0 and 10000),
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  author text not null check (length(trim(author)) between 1 and 120),
  text jsonb not null check (jsonb_typeof(text) = 'object' and length(trim(text->>'ru')) > 0),
  source text not null check (length(trim(source)) between 1 and 120),
  source_url text not null check (source_url ~ '^https://'),
  reviewed_on date,
  rating smallint check (rating between 1 and 5),
  is_published boolean not null default false,
  sort_order integer not null default 0 check (sort_order between 0 and 10000),
  created_at timestamptz not null default now()
);

alter table public.gallery_items enable row level security;
alter table public.reviews enable row level security;

create policy "public reads published gallery" on public.gallery_items for select to anon using (is_published);
create policy "administrator manages gallery" on public.gallery_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "public reads published reviews" on public.reviews for select to anon using (is_published);
create policy "administrator manages reviews" on public.reviews for all to authenticated using (public.is_admin()) with check (public.is_admin());

revoke all on public.gallery_items, public.reviews from anon, authenticated;
grant select on public.gallery_items, public.reviews to anon, authenticated;
grant insert, update, delete on public.gallery_items, public.reviews to authenticated;

drop policy if exists "administrator uploads menu images" on storage.objects;
create policy "administrator uploads cms images" on storage.objects for insert to authenticated
with check (bucket_id = 'menu-images' and public.is_admin() and (storage.foldername(name))[1] in ('menu','gallery','site'));
