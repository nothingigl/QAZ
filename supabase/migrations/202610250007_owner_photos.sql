-- Real photographs supplied by the owner; existing CMS choices are preserved.

-- Files are bundled under public/images and served by Next Image.

update public.site_settings set hero_image_path='/images/coffee-and-books.webp', hero_alt='{"ru": "Чашка кофе с латте-артом рядом с книгами в QAZBEK’S COFFEE", "kk": "", "en": "", "tr": ""}'::jsonb where id=1 and hero_image_path is null;

update public.site_settings set founder_image_path='/images/at-the-counter.webp', founder_alt='{"ru": "Қазыбек за кофейной стойкой QAZBEK’S COFFEE", "kk": "", "en": "", "tr": ""}'::jsonb where id=1 and founder_image_path is null;

update public.site_settings set training_image_path='/images/espresso-machine.webp', training_alt='{"ru": "Эспрессо-машина и чашки на рабочем месте бариста", "kk": "", "en": "", "tr": ""}'::jsonb where id=1 and training_image_path is null;

update public.site_settings set og_image_path='/images/coffee-and-books.webp', og_alt='{"ru": "Чашка кофе с латте-артом рядом с книгами в QAZBEK’S COFFEE", "kk": "", "en": "", "tr": ""}'::jsonb where id=1 and og_image_path is null;

insert into public.gallery_items (id,image_path,alt,caption,is_published,sort_order)
select id::uuid,image_path,alt,caption,is_published,sort_order from (values
('87650000-2026-4025-8000-000000000001','/images/entrance-day.webp','{"ru": "Вход в QAZBEK’S COFFEE днём", "kk": "", "en": "", "tr": ""}'::jsonb,'{"ru": "", "kk": "", "en": "", "tr": ""}'::jsonb,true,0),
('87650000-2026-4025-8000-000000000002','/images/coffee-served.webp','{"ru": "Чашка кофе с латте-артом в руке у стойки", "kk": "", "en": "", "tr": ""}'::jsonb,'{"ru": "", "kk": "", "en": "", "tr": ""}'::jsonb,true,1),
('87650000-2026-4025-8000-000000000003','/images/collection-shelf.webp','{"ru": "Коллекция фигурок на деревянной полке кофейни", "kk": "", "en": "", "tr": ""}'::jsonb,'{"ru": "", "kk": "", "en": "", "tr": ""}'::jsonb,true,2),
('87650000-2026-4025-8000-000000000004','/images/bar-atmosphere.webp','{"ru": "Кофейная стойка и тёплый свет в интерьере", "kk": "", "en": "", "tr": ""}'::jsonb,'{"ru": "", "kk": "", "en": "", "tr": ""}'::jsonb,true,3),
('87650000-2026-4025-8000-000000000005','/images/counter-details.webp','{"ru": "Посуда и детали на полках за кофейной стойкой", "kk": "", "en": "", "tr": ""}'::jsonb,'{"ru": "", "kk": "", "en": "", "tr": ""}'::jsonb,true,4),
('87650000-2026-4025-8000-000000000006','/images/entrance-evening.webp','{"ru": "Фирменная надпись на стеклянной двери кофейни", "kk": "", "en": "", "tr": ""}'::jsonb,'{"ru": "", "kk": "", "en": "", "tr": ""}'::jsonb,true,5)
) as photos(id,image_path,alt,caption,is_published,sort_order)
where not exists (select 1 from public.gallery_items)
on conflict (id) do nothing;
