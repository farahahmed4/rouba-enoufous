-- Rouba Al-Nofous (ربى النفوس) — Supabase Schema & Auth RLS
-- Run this in: Supabase Dashboard -> SQL Editor -> New Query

create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  theme_color text default '#5B1115',
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.majalis (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.programs(id) on delete cascade,
  title text not null,
  description text,
  professor text,
  professor_info text,
  session_date date,
  registration_url text,
  image_url text,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.programs enable row level security;
alter table public.majalis enable row level security;

-- Public read access for /programs and /programs/[id]
drop policy if exists "Public read programs" on public.programs;
create policy "Public read programs"
  on public.programs for select
  using (true);

drop policy if exists "Public read majalis" on public.majalis;
create policy "Public read majalis"
  on public.majalis for select
  using (true);

-- Authenticated admin-only write access for /admin
drop policy if exists "Auth insert programs" on public.programs;
create policy "Auth insert programs"
  on public.programs for insert
  to authenticated
  with check (true);

drop policy if exists "Auth update programs" on public.programs;
create policy "Auth update programs"
  on public.programs for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Auth delete programs" on public.programs;
create policy "Auth delete programs"
  on public.programs for delete
  to authenticated
  using (true);

drop policy if exists "Auth insert majalis" on public.majalis;
create policy "Auth insert majalis"
  on public.majalis for insert
  to authenticated
  with check (true);

drop policy if exists "Auth update majalis" on public.majalis;
create policy "Auth update majalis"
  on public.majalis for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Auth delete majalis" on public.majalis;
create policy "Auth delete majalis"
  on public.majalis for delete
  to authenticated
  using (true);

-- Public storage bucket for program/majlis images
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

drop policy if exists "Public read images bucket" on storage.objects;
create policy "Public read images bucket"
  on storage.objects for select
  using (bucket_id = 'images');

drop policy if exists "Auth upload images bucket" on storage.objects;
create policy "Auth upload images bucket"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'images');

drop policy if exists "Auth update images bucket" on storage.objects;
create policy "Auth update images bucket"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'images');

drop policy if exists "Auth delete images bucket" on storage.objects;
create policy "Auth delete images bucket"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'images');
