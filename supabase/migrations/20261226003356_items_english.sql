alter table public.items
  add column title_en text not null default '',
  add column description_en text not null default '';
