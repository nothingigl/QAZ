alter table public.site_settings
 add column if not exists blocks jsonb not null default '{}'::jsonb,
 add column if not exists page_seo jsonb not null default '{}'::jsonb,
 add column if not exists latitude double precision check(latitude between -90 and 90),
 add column if not exists longitude double precision check(longitude between -180 and 180);

update public.site_settings set blocks=(select jsonb_object_agg(key,jsonb_build_object('title','{"ru":"","kk":"","en":"","tr":""}'::jsonb,'enabled',true,'order',ordinality-1)) from unnest(array['founder','drinks','gallery','training','reviews','contact']) with ordinality as t(key,ordinality)) where blocks='{}';
update public.site_settings set page_seo=(select jsonb_object_agg(key,jsonb_build_object('title','{"ru":"","kk":"","en":"","tr":""}'::jsonb,'description','{"ru":"","kk":"","en":"","tr":""}'::jsonb)) from unnest(array['home','founder','training','menu','contact']) as t(key)) where page_seo='{}';
