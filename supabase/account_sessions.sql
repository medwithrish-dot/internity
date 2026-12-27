-- Optional migration. Apply after the updated internity.sql,
-- before enabling INTERNITY_SESSION_LIMITS=1. No changes to Supabase Auth.
begin;
create schema if not exists internity_private;
revoke all on schema internity_private from public, anon, authenticated;

-- One row per account doubles as a transaction lock. No historical time log.
create table if not exists internity_private.daily_time (
  owner uuid primary key references auth.users(id) on delete cascade,
  london_day date not null,
  used_seconds integer not null default 0 check (used_seconds between 0 and 7200)
);
create table if not exists internity_private.browser_sessions (
  owner uuid not null references auth.users(id) on delete cascade,
  auth_session uuid not null,
  -- Separate public handle. Auth session ids never leave the server.
  handle uuid not null unique default gen_random_uuid(),
  first_seen timestamptz not null,
  last_seen timestamptz not null,
  covered_until timestamptz,
  removed boolean not null default false,
  primary key(owner, auth_session)
);
alter table internity_private.daily_time enable row level security;
alter table internity_private.browser_sessions enable row level security;
revoke all on internity_private.daily_time, internity_private.browser_sessions from public, anon, authenticated;

-- The server supplies only a verified subject/session and a requested operation.
-- Neither the browser nor the service caller chooses a plan, elapsed time or date.
create or replace function public.internity_access(
  p_owner uuid, p_session uuid, p_action text, p_remove uuid default null
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_now timestamptz;
  v_day date;
  v_reset timestamptz;
  v_until timestamptz;
  v_target timestamptz;
  v_charge int;
  v_used int;
  v_premium boolean;
  v_limit constant int := 2;
  v_state text := 'ok';
  v_devices jsonb;
begin
  if p_action is null or p_action not in ('use','check','devices','remove')
    or (p_action = 'remove') <> (p_remove is not null) then
    raise exception 'Invalid operation';
  end if;
  -- Serialise all registrations, removals and reservations for the account,
  -- including simultaneous requests from different tabs and devices.
  insert into internity_private.daily_time(owner, london_day)
    values (p_owner, (clock_timestamp() at time zone 'Europe/London')::date)
    on conflict (owner) do nothing;
  perform 1 from internity_private.daily_time where owner = p_owner for update;
  v_now := date_trunc('second',clock_timestamp());
  v_day := (v_now at time zone 'Europe/London')::date;
  v_reset := (v_day + 1)::timestamp at time zone 'Europe/London';
  if not exists(select 1 from auth.sessions s where s.id=p_session and s.user_id=p_owner
                and (s.not_after is null or s.not_after > v_now)) then
    return jsonb_build_object('state','expired');
  end if;
  -- Supabase deletes signed-out sessions. Keep a removal marker only while
  -- its Auth session could still present a valid token after a refresh.
  delete from internity_private.browser_sessions b where b.owner=p_owner
    and not exists(select 1 from auth.sessions s where s.id=b.auth_session
      and s.user_id=p_owner and (s.not_after is null or s.not_after > v_now));
  -- Match viewer() and grantKey() in the app. PostgreSQL has built-in
  -- SHA-256, so no extension or browser-supplied entitlement is needed.
  v_premium := exists(select 1 from public.profiles where id=p_owner and plan='premium')
    or exists(select 1 from public.prep_notebooks
      where owner='premium:account:' || encode(sha256(convert_to(p_owner::text,'UTF8')),'hex'));
  -- If upgrading a database with more than two existing sessions, keep
  -- the two most recently active browsers. The same limit applies to all.
  update internity_private.browser_sessions set removed=true
    where owner=p_owner and auth_session in (
      select auth_session from internity_private.browser_sessions
      where owner=p_owner and not removed
      order by last_seen desc, first_seen desc, handle offset v_limit
    );
  if exists(select 1 from internity_private.browser_sessions
            where owner=p_owner and auth_session=p_session and removed) then
    return jsonb_build_object('state','removed');
  end if;
  if p_action='remove' then
    update internity_private.browser_sessions set removed=true
      where owner=p_owner and handle=p_remove and auth_session<>p_session;
  end if;
  if not exists(select 1 from internity_private.browser_sessions
                where owner=p_owner and auth_session=p_session) then
    if (select count(*) from internity_private.browser_sessions
        where owner=p_owner and not removed) >= v_limit then
      v_state := 'full';
    else
      insert into internity_private.browser_sessions(owner,auth_session,first_seen,last_seen)
        values (p_owner,p_session,v_now,v_now);
    end if;
  end if;
  update internity_private.daily_time set used_seconds=0,london_day=v_day
    where owner=p_owner and london_day<>v_day;
  select used_seconds into v_used from internity_private.daily_time where owner=p_owner;
  select covered_until into v_until from internity_private.browser_sessions
    where owner=p_owner and auth_session=p_session;
  v_until := greatest(v_now,coalesce(v_until,v_now));
  if v_state='ok' and not v_premium and v_used>=7200 and v_until<=v_now then
    v_state := 'limited';
  end if;
  if p_action='use' and v_state='ok' then
    -- Reserve only the uncovered part of a rolling 15-second window. Reloads,
    -- overlapping tabs and repeated calls cannot reset or multiply a lease.
    if not v_premium then
      v_target := least(v_now + interval '15 seconds',v_reset);
      v_charge := least(7200 - v_used,greatest(0,extract(epoch from (v_target-v_until))::integer));
      if v_charge > 0 then
        v_until := v_until + make_interval(secs => v_charge);
        v_used := v_used + v_charge;
        update internity_private.daily_time set used_seconds=v_used where owner=p_owner;
      end if;
    end if;
    update internity_private.browser_sessions
      set last_seen=v_now, covered_until=case when v_premium then null else v_until end
      where owner=p_owner and auth_session=p_session;
  end if;
  if p_action in ('devices','remove') then
    select coalesce(jsonb_agg(jsonb_build_object(
      'id',handle, 'current',auth_session=p_session, 'added',first_seen, 'last',last_seen
    ) order by (auth_session=p_session) desc,last_seen desc,handle),'[]'::jsonb)
    into v_devices from internity_private.browser_sessions where owner=p_owner and not removed;
  end if;
  return jsonb_build_object(
    'state',v_state, 'slots',v_limit, 'devices',v_devices,
    'remaining',case when v_premium then null else 7200-v_used end,
    'covered',extract(epoch from (v_until-v_now))::integer
  );
end $$;
revoke all on function public.internity_access(uuid,uuid,text,uuid) from public, anon, authenticated;
grant execute on function public.internity_access(uuid,uuid,text,uuid) to service_role;
commit;
