-- Rouba Al-Nofous (ربى النفوس) — Supabase Schema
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
create policy "Public read programs"
  on public.programs for select
  using (true);

create policy "Public read majalis"
  on public.majalis for select
  using (true);

-- Note: Restrict insert/update/delete to authenticated admins before production launch.
-- To test /admin locally without Auth, you can temporarily add write policies in Supabase Dashboard.

-- Public storage bucket for program/majlis images
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

create policy "Public read images bucket"
  on storage.objects for select
  using (bucket_id = 'images');
