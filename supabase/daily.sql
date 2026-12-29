-- Run once for a dedicated Daily Challenge store. An existing table with
-- this name stops the migration before any grants or policies change.
begin;
create table public.internity_daily_v1 (
  owner text primary key check (
    owner ~ '^daily-(board-v1:[0-9]{4}-[0-9]{2}-[0-9]{2}|ticket-v1:[a-f0-9]{24})$'
  ),
  revision integer not null check (revision > 0),
  updated_at timestamptz not null default now(),
  payload jsonb not null check ((
    jsonb_typeof(payload->'data') = 'object'
    and payload->'items' = '[]'::jsonb
    and payload->'rev' = to_jsonb(revision)
  ) is true)
);
alter table public.internity_daily_v1 enable row level security;
revoke all on public.internity_daily_v1 from public, anon, authenticated, service_role;
grant select, insert, update on public.internity_daily_v1 to service_role;
commit;
