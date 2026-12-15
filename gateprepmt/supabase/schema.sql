-- GATE MT — Minimal, Storage-Optimized Supabase Schema
-- Keeps all PDFs, images, and question JSONs in GitHub/Vercel (0 MB Supabase Storage).
-- Stores only tiny student profiles and compact per-question progress rows (~60 bytes/row).

-- 1. Student Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  target_year smallint not null default 2027,
  bookmarks text[] not null default '{}',
  attempt_history jsonb not null default '[]'::jsonb,
  streak jsonb not null default '{}'::jsonb,
  flashcards text[] not null default '{}',
  updated_at timestamptz not null default now()
);

-- Safe migration for existing deployments
alter table public.profiles
  add column if not exists bookmarks text[] not null default '{}',
  add column if not exists attempt_history jsonb not null default '[]'::jsonb,
  add column if not exists streak jsonb not null default '{}'::jsonb,
  add column if not exists flashcards text[] not null default '{}';

alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using ((select auth.uid()) = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check ((select auth.uid()) = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- 2. Compact Question Progress
-- outcome codes: 0 = attempted, 1 = correct, 2 = incorrect, 3 = completed
-- Note: subject, topic, and year are NOT duplicated here; they are resolved from static JSON.
create table if not exists public.question_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id varchar(16) not null,
  outcome smallint not null check (outcome in (0, 1, 2, 3)),
  updated_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

alter table public.question_progress enable row level security;

drop policy if exists "Users can view own progress" on public.question_progress;
create policy "Users can view own progress"
  on public.question_progress for select
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can upsert own progress" on public.question_progress;
create policy "Users can upsert own progress"
  on public.question_progress for insert
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own progress" on public.question_progress;
create policy "Users can update own progress"
  on public.question_progress for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own progress" on public.question_progress;
create policy "Users can delete own progress"
  on public.question_progress for delete
  using ((select auth.uid()) = user_id);

-- 3. Auto-create Student Profile on Email or Google Sign-Up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data ->> 'full_name',
      new.raw_user_meta_data ->> 'name',
      split_part(new.email, '@', 1)
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 4. Explicit Table Privileges (RLS still isolates every row per user)
grant usage on schema public to anon, authenticated;
grant select on public.profiles to anon;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.question_progress to authenticated;
