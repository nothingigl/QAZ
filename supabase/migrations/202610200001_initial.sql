create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id smallint primary key default 1 check (id = 1),
  address text not null default '', hours text not null default '', phone text not null default '',
  map_url text not null default '', instagram_url text not null default '', founder_instagram_url text not null default '',
  slogan jsonb not null check (jsonb_typeof(slogan) = 'object' and slogan->>'ru' = 'Искусство в каждой чашке'),
  story jsonb not null check (jsonb_typeof(story) = 'object' and length(trim(story->>'ru')) > 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name jsonb not null check (jsonb_typeof(name) = 'object' and length(trim(name->>'ru')) > 0),
  description jsonb not null default '{"ru":"","kk":"","en":"","tr":""}'::jsonb check (jsonb_typeof(description) = 'object'),
  price integer not null check (price between 0 and 1000000),
  category text not null check (category in ('coffee','tea','dessert')),
  image_path text, is_published boolean not null default false, sort_order integer not null default 0 check (sort_order between 0 and 10000),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.admin_users where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;
alter table public.menu_items enable row level security;

drop policy if exists "administrator reads own allowlist row" on public.admin_users;
create policy "administrator reads own allowlist row" on public.admin_users for select to authenticated using (user_id = auth.uid());
drop policy if exists "public reads site settings" on public.site_settings;
create policy "public reads site settings" on public.site_settings for select to anon,authenticated using (true);
drop policy if exists "administrator updates site settings" on public.site_settings;
create policy "administrator updates site settings" on public.site_settings for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "public reads published menu" on public.menu_items;
create policy "public reads published menu" on public.menu_items for select to anon using (is_published);
drop policy if exists "administrator reads all menu" on public.menu_items;
create policy "administrator reads all menu" on public.menu_items for select to authenticated using (public.is_admin() or is_published);
drop policy if exists "administrator inserts menu" on public.menu_items;
create policy "administrator inserts menu" on public.menu_items for insert to authenticated with check (public.is_admin());
drop policy if exists "administrator updates menu" on public.menu_items;
create policy "administrator updates menu" on public.menu_items for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "administrator deletes menu" on public.menu_items;
create policy "administrator deletes menu" on public.menu_items for delete to authenticated using (public.is_admin());

revoke all on public.admin_users,public.site_settings,public.menu_items from anon,authenticated;
grant select on public.site_settings to anon,authenticated;
grant select on public.menu_items to anon,authenticated;
grant select on public.admin_users to authenticated;
grant insert,update,delete on public.menu_items to authenticated;
grant update on public.site_settings to authenticated;

insert into public.site_settings(id,map_url,instagram_url,founder_instagram_url,slogan,story) values (
  1,'https://go.2gis.com/ismFT',
  'https://www.instagram.com/qazbeks_coffee?utm_source=ig_web_button_share_sheet&rpxt=ZDNlZDc0MzIxNw==',
  'https://www.instagram.com/barista_kazybek?utm_source=ig_web_button_share_sheet&mdxt=ZDNlZDc0MzIxNw==',
  '{"ru":"Искусство в каждой чашке","kk":"","en":"","tr":""}'::jsonb,
  jsonb_build_object('ru',E'QAZBEK’S COFFEE основана в 2024 году профессиональным бариста Қазыбеком. Он открыл кофейню, чтобы делиться культурой кофе и предлагать качественно приготовленные классические напитки.\n\nҚазыбек продолжает лично работать за кофемашиной и общаться с гостями. Он также обучает молодых людей профессии бариста.\n\nВ основе бренда — классические рецепты, точность приготовления, постоянство качества, уважение к ремеслу, доверие и человеческое отношение. QAZBEK’S COFFEE стремится стать узнаваемым большим брендом, сохраняя качество.','kk','','en','','tr','')
) on conflict (id) do nothing;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('menu-images','menu-images',true,4000000,array['image/jpeg','image/png','image/webp']) on conflict (id) do update set public=true,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists "public reads menu images" on storage.objects;
create policy "public reads menu images" on storage.objects for select to public using (bucket_id='menu-images');
drop policy if exists "administrator uploads menu images" on storage.objects;
create policy "administrator uploads menu images" on storage.objects for insert to authenticated with check (bucket_id='menu-images' and public.is_admin() and (storage.foldername(name))[1]='menu');
drop policy if exists "administrator updates menu images" on storage.objects;
create policy "administrator updates menu images" on storage.objects for update to authenticated using (bucket_id='menu-images' and public.is_admin()) with check (bucket_id='menu-images' and public.is_admin());
drop policy if exists "administrator deletes menu images" on storage.objects;
create policy "administrator deletes menu images" on storage.objects for delete to authenticated using (bucket_id='menu-images' and public.is_admin());

-- Bootstrap is intentionally manual after creating the Auth user in the dashboard:
-- insert into public.admin_users(user_id) values ('00000000-0000-0000-0000-000000000000');
