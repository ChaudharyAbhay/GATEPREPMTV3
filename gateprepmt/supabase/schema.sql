-- GATE MT — Minimal, Storage-Optimized Supabase Schema
-- Keeps all PDFs, images, and question JSONs in GitHub/Vercel (0 MB Supabase Storage).
-- Stores only tiny student profiles and compact per-question progress rows (~60 bytes/row).

-- 1. Student Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  target_year smallint not null default 2027,
  role text not null default 'student' check (role in ('student', 'admin')),
  bookmarks text[] not null default '{}',
  attempt_history jsonb not null default '[]'::jsonb,
  streak jsonb not null default '{}'::jsonb,
  study_sync jsonb not null default '{}'::jsonb,
  flashcards text[] not null default '{}',
  updated_at timestamptz not null default now()
);

-- Safe migration for existing deployments
alter table public.profiles
  add column if not exists role text not null default 'student',
  add column if not exists bookmarks text[] not null default '{}',
  add column if not exists attempt_history jsonb not null default '[]'::jsonb,
  add column if not exists streak jsonb not null default '{}'::jsonb,
  add column if not exists study_sync jsonb not null default '{}'::jsonb,
  add column if not exists flashcards text[] not null default '{}';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'profiles_role_check'
      and conrelid = 'public.profiles'::regclass
  ) then
    alter table public.profiles
      add constraint profiles_role_check check (role in ('student', 'admin'));
  end if;
end $$;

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

-- Prevent non-admin users from self-promoting or tampering with role
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  jwt_role text := coalesce(current_setting('request.jwt.claim.role', true), '');
begin
  if tg_op = 'INSERT' then
    if current_user not in ('postgres', 'service_role') and jwt_role <> 'service_role' then
      new.role := 'student';
    end if;
    return new;
  end if;

  if tg_op = 'UPDATE' and new.role is distinct from old.role then
    if current_user not in ('postgres', 'service_role')
       and jwt_role <> 'service_role'
       and not exists (
         select 1
         from public.profiles p
         where p.id = (select auth.uid())
           and p.role = 'admin'
       ) then
      raise exception 'Only administrators can change user roles';
    end if;
  end if;

  return new;
end;
$$;

revoke execute on function public.protect_profile_role() from public, anon, authenticated;

drop trigger if exists trg_protect_profile_role on public.profiles;
create trigger trg_protect_profile_role
  before insert or update on public.profiles
  for each row execute procedure public.protect_profile_role();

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

create index if not exists idx_question_progress_user_outcome
  on public.question_progress (user_id, outcome);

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

-- 4. Role Check Helper
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = (select auth.uid())
      and p.role = 'admin'
  );
$$;

revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- 5. Homepage-Only Cached Streak Leaderboard RPC (Privacy-Safe, No Emails)
create or replace function public.get_streak_leaderboard(max_rows integer default 10)
returns table (
  rank_pos integer,
  display_name text,
  target_year smallint,
  current_streak integer,
  best_streak integer,
  pyqs_attempted bigint,
  papers_attempted integer,
  completed_today boolean,
  is_self boolean
)
language sql
stable
security definer
set search_path = ''
as $$
  with today_ref as (
    select (timezone('Asia/Kolkata', now()))::date as ist_today
  ),
  qp_agg as (
    select
      qp.user_id,
      count(*)::bigint as pyqs_attempted
    from public.question_progress qp
    group by qp.user_id
  ),
  ranked_source as (
    select
      p.id,
      coalesce(nullif(btrim(p.full_name), ''), 'GATE Aspirant') as display_name,
      p.target_year,
      case
        when (p.streak ->> 'qd') ~ '^\d{4}-\d{2}-\d{2}$'
         and (p.streak ->> 'qd')::date >= (tr.ist_today - 1)
         and (p.streak ->> 'c') ~ '^\d+$'
        then (p.streak ->> 'c')::integer
        else 0
      end as current_streak,
      case
        when (p.streak ->> 'b') ~ '^\d+$'
        then (p.streak ->> 'b')::integer
        else 0
      end as best_streak,
      coalesce(qa.pyqs_attempted, 0)::bigint as pyqs_attempted,
      case
        when jsonb_typeof(p.attempt_history) = 'array'
        then jsonb_array_length(p.attempt_history)
        else 0
      end as papers_attempted,
      (
        (p.streak ->> 'qd') ~ '^\d{4}-\d{2}-\d{2}$'
        and (p.streak ->> 'qd')::date = tr.ist_today
      ) as completed_today,
      (p.id = (select auth.uid())) as is_self
    from public.profiles p
    cross join today_ref tr
    left join qp_agg qa on qa.user_id = p.id
  )
  select
    (row_number() over (
      order by rs.current_streak desc, rs.best_streak desc, rs.pyqs_attempted desc, rs.papers_attempted desc
    ))::integer as rank_pos,
    rs.display_name,
    rs.target_year,
    rs.current_streak,
    rs.best_streak,
    rs.pyqs_attempted,
    rs.papers_attempted,
    rs.completed_today,
    rs.is_self
  from ranked_source rs
  where rs.current_streak > 0 or rs.best_streak > 0 or rs.pyqs_attempted > 0
  order by rs.current_streak desc, rs.best_streak desc, rs.pyqs_attempted desc, rs.papers_attempted desc
  limit greatest(1, least(coalesce(max_rows, 10), 25));
$$;

revoke execute on function public.get_streak_leaderboard(integer) from public;
grant execute on function public.get_streak_leaderboard(integer) to anon, authenticated;

-- 6. Tabular Student Progress Board RPC (Public-safe for peers; full email/ID only for Admins)
create or replace function public.get_cohort_progress_table(
  page_num integer default 1,
  page_size integer default 25,
  search_text text default '',
  sort_col text default 'pyqs_attempted',
  sort_dir text default 'desc'
)
returns table (
  total_count bigint,
  student_id uuid,
  display_name text,
  email text,
  target_year smallint,
  role text,
  pyqs_attempted bigint,
  pyqs_correct bigint,
  pyq_accuracy_pct numeric,
  papers_attempted integer,
  best_gate_score integer,
  current_streak integer,
  best_streak integer,
  flashcards_count integer,
  last_active_at timestamptz,
  is_self boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  caller_admin boolean := public.is_admin();
  safe_page integer := greatest(1, coalesce(page_num, 1));
  safe_size integer := greatest(5, least(coalesce(page_size, 25), 100));
  safe_offset integer := (safe_page - 1) * safe_size;
  needle text := lower(btrim(coalesce(search_text, '')));
  s_col text := coalesce(sort_col, 'pyqs_attempted');
  s_asc boolean := lower(coalesce(sort_dir, 'desc')) = 'asc';
  ist_today date := (timezone('Asia/Kolkata', now()))::date;
begin
  return query
  with qp_agg as (
    select
      qp.user_id,
      count(*)::bigint as pyqs_attempted,
      count(*) filter (where qp.outcome in (1, 3))::bigint as pyqs_correct
    from public.question_progress qp
    group by qp.user_id
  ),
  base as (
    select
      case when caller_admin then p.id else null::uuid end as student_id,
      coalesce(nullif(btrim(p.full_name), ''), 'GATE Aspirant') as display_name,
      case when caller_admin then u.email::text else null::text end as email,
      p.target_year,
      p.role,
      coalesce(qa.pyqs_attempted, 0)::bigint as pyqs_attempted,
      coalesce(qa.pyqs_correct, 0)::bigint as pyqs_correct,
      case
        when coalesce(qa.pyqs_attempted, 0) > 0
        then round((qa.pyqs_correct::numeric / qa.pyqs_attempted::numeric) * 100, 1)
        else 0::numeric
      end as pyq_accuracy_pct,
      case
        when jsonb_typeof(p.attempt_history) = 'array'
        then jsonb_array_length(p.attempt_history)
        else 0
      end as papers_attempted,
      coalesce((
        select max(
          case
            when (elem ->> 'gs') ~ '^-?\d+(\.\d+)?$'
            then round((elem ->> 'gs')::numeric)::integer
            else 0
          end
        )
        from jsonb_array_elements(
          case when jsonb_typeof(p.attempt_history) = 'array' then p.attempt_history else '[]'::jsonb end
        ) elem
      ), 0)::integer as best_gate_score,
      case
        when (p.streak ->> 'qd') ~ '^\d{4}-\d{2}-\d{2}$'
         and (p.streak ->> 'qd')::date >= (ist_today - 1)
         and (p.streak ->> 'c') ~ '^\d+$'
        then (p.streak ->> 'c')::integer
        else 0
      end as current_streak,
      case
        when (p.streak ->> 'b') ~ '^\d+$'
        then (p.streak ->> 'b')::integer
        else 0
      end as best_streak,
      coalesce(array_length(p.flashcards, 1), 0)::integer as flashcards_count,
      p.updated_at as last_active_at,
      (p.id = (select auth.uid())) as is_self
    from public.profiles p
    left join qp_agg qa on qa.user_id = p.id
    left join auth.users u on caller_admin and u.id = p.id
    where (
      needle = ''
      or lower(coalesce(p.full_name, '')) like '%' || needle || '%'
      or p.target_year::text like '%' || needle || '%'
      or (caller_admin and lower(coalesce(u.email, '')) like '%' || needle || '%')
    )
  ),
  counted as (
    select count(*)::bigint as total_cnt from base
  )
  select
    c.total_cnt as total_count,
    b.student_id,
    b.display_name,
    b.email,
    b.target_year,
    b.role,
    b.pyqs_attempted,
    b.pyqs_correct,
    b.pyq_accuracy_pct,
    b.papers_attempted,
    b.best_gate_score,
    b.current_streak,
    b.best_streak,
    b.flashcards_count,
    b.last_active_at,
    b.is_self
  from base b
  cross join counted c
  order by
    case when s_asc and s_col = 'display_name' then b.display_name end asc,
    case when not s_asc and s_col = 'display_name' then b.display_name end desc,
    case when s_asc and s_col = 'pyqs_attempted' then b.pyqs_attempted end asc,
    case when not s_asc and s_col = 'pyqs_attempted' then b.pyqs_attempted end desc,
    case when s_asc and s_col = 'papers_attempted' then b.papers_attempted end asc,
    case when not s_asc and s_col = 'papers_attempted' then b.papers_attempted end desc,
    case when s_asc and s_col = 'current_streak' then b.current_streak end asc,
    case when not s_asc and s_col = 'current_streak' then b.current_streak end desc,
    case when s_asc and s_col = 'best_gate_score' then b.best_gate_score end asc,
    case when not s_asc and s_col = 'best_gate_score' then b.best_gate_score end desc,
    case when s_asc and s_col = 'last_active_at' then b.last_active_at end asc,
    case when not s_asc and s_col = 'last_active_at' then b.last_active_at end desc,
    b.pyqs_attempted desc,
    b.current_streak desc,
    b.last_active_at desc
  offset safe_offset
  limit safe_size;
end;
$$;

revoke execute on function public.get_cohort_progress_table(integer, integer, text, text, text) from public;
grant execute on function public.get_cohort_progress_table(integer, integer, text, text, text) to anon, authenticated;

-- 7. Admin-Only Management RPCs
create or replace function public.admin_set_user_role(
  target_id uuid,
  new_role text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  admin_count integer;
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  if new_role not in ('student', 'admin') then
    raise exception 'Invalid role: %', new_role;
  end if;

  if new_role = 'student' then
    select count(*) into admin_count from public.profiles where role = 'admin';
    if admin_count <= 1 and exists (
      select 1 from public.profiles where id = target_id and role = 'admin'
    ) then
      raise exception 'Cannot demote the last remaining admin';
    end if;
  end if;

  update public.profiles
  set role = new_role,
      updated_at = now()
  where id = target_id;
end;
$$;

revoke execute on function public.admin_set_user_role(uuid, text) from public, anon;
grant execute on function public.admin_set_user_role(uuid, text) to authenticated;

create or replace function public.admin_get_cohort_diagnostics()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  ist_today date := (timezone('Asia/Kolkata', now()))::date;
  result jsonb;
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  with profile_stats as (
    select
      count(*)::bigint as total_users,
      count(*) filter (where p.role = 'admin')::bigint as admin_count,
      count(*) filter (where p.updated_at >= now() - interval '7 days')::bigint as active_7d,
      count(*) filter (
        where (p.streak ->> 'qd') ~ '^\d{4}-\d{2}-\d{2}$'
          and (p.streak ->> 'qd')::date >= (ist_today - 1)
          and coalesce(nullif(p.streak ->> 'c', ''), '0') ~ '^\d+$'
          and (p.streak ->> 'c')::integer > 0
      )::bigint as active_streaks,
      coalesce(sum(
        case when jsonb_typeof(p.attempt_history) = 'array' then jsonb_array_length(p.attempt_history) else 0 end
      ), 0)::bigint as total_papers_attempted
    from public.profiles p
  ),
  qp_totals as (
    select
      count(*)::bigint as total_pyq_attempts,
      count(*) filter (where outcome in (1, 3))::bigint as total_pyq_correct
    from public.question_progress
  ),
  missed as (
    select
      qp.question_id,
      count(*)::bigint as attempts,
      count(*) filter (where qp.outcome = 2)::bigint as incorrect_count
    from public.question_progress qp
    group by qp.question_id
    having count(*) filter (where qp.outcome = 2) > 0
    order by incorrect_count desc, attempts desc
    limit 15
  ),
  bookmarked as (
    select
      bm.qid as question_id,
      count(*)::bigint as bookmark_count
    from public.profiles p
    cross join lateral unnest(p.bookmarks) as bm(qid)
    group by bm.qid
    order by bookmark_count desc
    limit 12
  )
  select jsonb_build_object(
    'summary', jsonb_build_object(
      'totalUsers', ps.total_users,
      'adminCount', ps.admin_count,
      'active7d', ps.active_7d,
      'activeStreaks', ps.active_streaks,
      'totalPapersAttempted', ps.total_papers_attempted,
      'totalPyqAttempts', qt.total_pyq_attempts,
      'totalPyqCorrect', qt.total_pyq_correct
    ),
    'mostMissed', coalesce((
      select jsonb_agg(jsonb_build_object(
        'questionId', m.question_id,
        'attempts', m.attempts,
        'incorrectCount', m.incorrect_count
      ))
      from missed m
    ), '[]'::jsonb),
    'mostBookmarked', coalesce((
      select jsonb_agg(jsonb_build_object(
        'questionId', b.question_id,
        'bookmarkCount', b.bookmark_count
      ))
      from bookmarked b
    ), '[]'::jsonb)
  ) into result
  from profile_stats ps
  cross join qp_totals qt;

  return coalesce(result, '{}'::jsonb);
end;
$$;

revoke execute on function public.admin_get_cohort_diagnostics() from public, anon;
grant execute on function public.admin_get_cohort_diagnostics() to authenticated;

create or replace function public.admin_get_student_detail(target_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  result jsonb;
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  select jsonb_build_object(
    'id', p.id,
    'fullName', coalesce(nullif(btrim(p.full_name), ''), 'GATE Aspirant'),
    'email', u.email,
    'targetYear', p.target_year,
    'role', p.role,
    'streak', p.streak,
    'attemptHistory', p.attempt_history,
    'bookmarksCount', coalesce(array_length(p.bookmarks, 1), 0),
    'flashcardsCount', coalesce(array_length(p.flashcards, 1), 0),
    'updatedAt', p.updated_at,
    'questionProgress', coalesce((
      select jsonb_agg(jsonb_build_object('q', qp.question_id, 'o', qp.outcome))
      from public.question_progress qp
      where qp.user_id = p.id
    ), '[]'::jsonb)
  ) into result
  from public.profiles p
  left join auth.users u on u.id = p.id
  where p.id = target_id;

  return result;
end;
$$;

revoke execute on function public.admin_get_student_detail(uuid) from public, anon;
grant execute on function public.admin_get_student_detail(uuid) to authenticated;

-- 8. Compact Submitted Exam Answer Sheets (Latest 20/user; active drafts stay local)
create table if not exists public.exam_attempts (
  user_id uuid not null references auth.users (id) on delete cascade,
  attempt_id text not null,
  paper_id text not null,
  year smallint not null,
  answers jsonb not null default '{}'::jsonb,
  submitted_at bigint not null,
  primary key (user_id, attempt_id)
);

create index if not exists idx_exam_attempts_user_time
  on public.exam_attempts (user_id, submitted_at desc);

alter table public.exam_attempts enable row level security;

drop policy if exists "Users can view own exam attempts" on public.exam_attempts;
create policy "Users can view own exam attempts"
  on public.exam_attempts for select
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert own exam attempts" on public.exam_attempts;
create policy "Users can insert own exam attempts"
  on public.exam_attempts for insert
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own exam attempts" on public.exam_attempts;
create policy "Users can update own exam attempts"
  on public.exam_attempts for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own exam attempts" on public.exam_attempts;
create policy "Users can delete own exam attempts"
  on public.exam_attempts for delete
  using ((select auth.uid()) = user_id);

create or replace function public.trim_old_exam_attempts()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.exam_attempts
  where user_id = new.user_id
    and attempt_id not in (
      select attempt_id
      from public.exam_attempts
      where user_id = new.user_id
      order by submitted_at desc
      limit 20
    );
  return null;
end;
$$;

revoke execute on function public.trim_old_exam_attempts() from public, anon, authenticated;

drop trigger if exists trg_trim_old_exam_attempts on public.exam_attempts;
create trigger trg_trim_old_exam_attempts
  after insert on public.exam_attempts
  for each row execute procedure public.trim_old_exam_attempts();

-- 9. Explicit Table Privileges (RLS still isolates every row per user)
grant usage on schema public to anon, authenticated;
grant select on public.profiles to anon;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.question_progress to authenticated;
grant select, insert, update, delete on public.exam_attempts to authenticated;
