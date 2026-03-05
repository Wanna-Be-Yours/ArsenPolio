-- =============================================
-- Jalankan ini di Supabase SQL Editor
-- =============================================

create table diary_entries (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  content      text default '',
  tags         text[] default '{}',
  mood         text default '',
  image_url    text default '',
  pinned       boolean default false,
  page_number  integer not null,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

-- Index untuk sorting & search
create index on diary_entries (page_number);
create index on diary_entries (pinned);
create index on diary_entries using gin(tags);

-- Enable RLS
alter table diary_entries enable row level security;

-- Policy: semua orang boleh membaca
create policy "Public read"
  on diary_entries for select
  using (true);

-- Policy: hanya lewat API (service role) yang bisa write
-- Insert/Update/Delete dikontrol via password di API Route kita
create policy "API write"
  on diary_entries for all
  using (true)
  with check (true);

-- =============================================
-- Storage bucket untuk gambar diary
-- =============================================
insert into storage.buckets (id, name, public)
values ('diary-images', 'diary-images', true);

create policy "Public image read"
  on storage.objects for select
  using (bucket_id = 'diary-images');

create policy "API image upload"
  on storage.objects for insert
  with check (bucket_id = 'diary-images');

create policy "API image delete"
  on storage.objects for delete
  using (bucket_id = 'diary-images');