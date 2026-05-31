-- Postly — full database schema (run once in Supabase SQL Editor)
-- WARNING: drops existing Postly tables and recreates them from scratch.

-- ---------------------------------------------------------------------------
-- Cleanup
-- ---------------------------------------------------------------------------

drop trigger if exists on_auth_user_created on auth.users;

drop function if exists public.handle_new_user();

drop table if exists public.captions cascade;
drop table if exists public.content_plans cascade;
drop table if exists public.profiles cascade;

drop type if exists public.platform cascade;

-- ---------------------------------------------------------------------------
-- Types
-- ---------------------------------------------------------------------------

create type public.platform as enum ('instagram', 'tiktok');

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  niche text,
  tone_of_voice text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.content_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  niche text not null,
  tone_of_voice text not null,
  created_at timestamptz not null default now()
);

create table public.captions (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.content_plans (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  day_number smallint not null check (day_number between 1 and 30),
  platform public.platform not null,
  content text not null,
  scheduled_date date not null,
  created_at timestamptz not null default now(),
  constraint captions_plan_day_platform_unique unique (plan_id, day_number, platform)
);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------

create index captions_user_id_idx on public.captions (user_id);
create index captions_plan_id_idx on public.captions (plan_id);
create index captions_scheduled_date_idx on public.captions (scheduled_date);
create index content_plans_user_id_idx on public.content_plans (user_id);

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.content_plans enable row level security;
alter table public.captions enable row level security;

create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

create policy "content_plans_select_own"
  on public.content_plans for select
  using (auth.uid() = user_id);

create policy "content_plans_insert_own"
  on public.content_plans for insert
  with check (auth.uid() = user_id);

create policy "content_plans_delete_own"
  on public.content_plans for delete
  using (auth.uid() = user_id);

create policy "captions_select_own"
  on public.captions for select
  using (auth.uid() = user_id);

create policy "captions_insert_own"
  on public.captions for insert
  with check (auth.uid() = user_id);

create policy "captions_delete_own"
  on public.captions for delete
  using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Auth trigger — auto-create profile on signup
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
