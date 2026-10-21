-- One allowlisted administrator. Existing installations must remove extra rows before applying.
create unique index if not exists single_administrator on public.admin_users ((true));
create index if not exists published_menu_order on public.menu_items (sort_order,created_at) where is_published;
create index if not exists published_gallery_order on public.gallery_items (sort_order,created_at) where is_published;
create index if not exists published_reviews_order on public.reviews (sort_order,created_at) where is_published;

-- Serialise publication checks so concurrent saves cannot exceed six selected photos.
create or replace function public.limit_gallery_publication() returns trigger
language plpgsql set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(7210413);
  if new.is_published and (select count(*) from public.gallery_items where is_published and id <> new.id) >= 6 then
    raise exception 'Publish at most six gallery images';
  end if;
  return new;
end;
$$;
create trigger limit_gallery_publication before insert or update on public.gallery_items
for each row execute function public.limit_gallery_publication();

-- JSONB keeps each locale independent while preventing missing Russian text.
alter table public.gallery_items add constraint gallery_russian_alt check (coalesce(length(trim(alt->>'ru')),0)>0);
alter table public.reviews add constraint review_russian_text check (coalesce(length(trim(text->>'ru')),0)>0);
