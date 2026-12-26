-- Apply in staging first, after checking compatibility with existing policies.
begin;
-- Minimal bootstrap for a fresh Supabase project. Preserve the existing relations on upgrade.
create table if not exists public.profiles(id uuid primary key references auth.users on delete cascade,plan text not null default 'free',stripe_customer_id text unique,stripe_subscription_id text unique);
create table if not exists public.question_attempts(id uuid primary key default gen_random_uuid(),user_id uuid references auth.users on delete cascade);
create table if not exists public.prep_notebooks(
owner text primary key, revision int not null check(revision>0),updated_at timestamptz not null default now(),
payload jsonb not null check(jsonb_typeof(payload->'items')='array' and (payload->>'rev')::integer=revision));
alter table public.prep_notebooks enable row level security;
revoke all on public.prep_notebooks from public,anon,authenticated;
grant select,insert,update,delete on public.prep_notebooks to service_role;
create table if not exists public.prep_sessions(
 id uuid primary key, owner text not null, revision integer not null default 0,
 created_at timestamptz not null default now(),payload jsonb not null,
 check(payload->>'id'=id::text and (payload->>'rev')::int=revision));
create index if not exists prep_owner on public.prep_sessions(owner,created_at desc);
create table if not exists public.prep_usage(
 owner text not null, day date not null, units integer not null default 0, starts integer not null default 0,primary key(owner,day));
create table if not exists public.coaching_usage(
 owner uuid not null references auth.users on delete cascade, request_id uuid not null,
 created_at timestamptz not null default now(), tokens int,primary key(owner,request_id));
alter table public.prep_sessions enable row level security;
alter table public.prep_usage enable row level security;
alter table public.coaching_usage enable row level security;
revoke all on public.prep_sessions,public.prep_usage,public.coaching_usage from public,anon,authenticated;
grant select,insert,update,delete on public.prep_sessions,public.prep_usage,public.coaching_usage to service_role;

create or replace function public.start_prep(who text,sid uuid,body jsonb,units int,cap int) returns void
language plpgsql set search_path=public as $$
declare today date := (now() at time zone 'utc')::date;
begin
 if units<0 or units>50 then raise exception 'invalid_size'; end if;
 insert into prep_usage(owner,day) values (who,today) on conflict do nothing;
 update prep_usage u set units=u.units+start_prep.units,starts=starts+1
 where owner=who and day=today and (cap in (-1,-2) or u.units+start_prep.units<=cap) and (cap=-2 or starts<100);
 if not found then raise exception 'daily_limit'; end if;
 insert into prep_sessions(id,owner,payload) values(sid,who,body);
end $$;
create or replace function public.reserve_coaching(who uuid,rid uuid,cap int) returns void
language plpgsql set search_path=public as $$
begin
 perform pg_advisory_xact_lock(hashtext(who::text));
 if exists(select from coaching_usage where owner=who and created_at>now()-interval '15 seconds') or
 (select count(*) from coaching_usage where owner=who and created_at>=date_trunc('month',now(),'UTC'))>=cap then raise exception 'quota'; end if;
 insert into coaching_usage(owner,request_id) values(who,rid);
end $$;
revoke execute on function public.start_prep(text,uuid,jsonb,int,int),public.reserve_coaching(uuid,uuid,int) from public,anon,authenticated;
grant execute on function public.start_prep(text,uuid,jsonb,int,int),public.reserve_coaching(uuid,uuid,int) to service_role;
-- Existing browser writes replaced by server-only operations. Inspect existing column grants too.
grant select,insert,update on public.profiles to service_role;
grant select on public.question_attempts to authenticated;
drop policy if exists internity_read_legacy on public.question_attempts;
create policy internity_read_legacy on public.question_attempts for select to authenticated using(user_id=auth.uid());
alter table public.profiles enable row level security;
alter table public.question_attempts enable row level security;
revoke insert,update,delete on public.profiles,public.question_attempts from anon,authenticated,public;
drop policy if exists internity_own_profile on public.profiles;
create policy internity_own_profile on public.profiles as restrictive for select to anon,authenticated using(id=auth.uid());
drop policy if exists internity_own_attempts on public.question_attempts;
create policy internity_own_attempts on public.question_attempts as restrictive for select to anon,authenticated using(user_id=auth.uid());
create or replace function public.new_internity_profile() returns trigger language plpgsql security definer set search_path='' as $$
begin insert into public.profiles(id,plan) values(new.id,'free') on conflict(id) do nothing; return new; end $$;
revoke execute on function public.new_internity_profile() from public,anon,authenticated;
drop trigger if exists internity_profile on auth.users;
create trigger internity_profile after insert on auth.users for each row execute function public.new_internity_profile();
create table if not exists public.prep_content (
slug text not null,revision integer not null check(revision>0),status text not null check(status in ('draft','published','withdrawn')),
source text not null,author uuid not null,item jsonb not null,created_at timestamptz not null default now(),primary key(slug,revision));
alter table public.prep_content enable row level security;
revoke all on public.prep_content from public,anon,authenticated;
grant select,insert on public.prep_content to service_role;
commit;
