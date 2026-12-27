-- Optional opt-in game board. The app server verifies the signed-in player
-- before supplying p_owner. Public reads pass NULL and use the same RPC.
begin;
create schema if not exists internity_private;
revoke all on schema internity_private from public, anon, authenticated;

create table if not exists internity_private.board_players (
  owner uuid primary key references auth.users(id) on delete cascade,
  player_name text not null unique default
    ('Player ' || upper(left(replace(gen_random_uuid()::text, '-', ''),12))),
  last_start timestamptz,
  last_submit timestamptz
);
create table if not exists internity_private.board_tickets (
  owner uuid not null references internity_private.board_players(owner) on delete cascade,
  game text not null,
  ticket uuid not null unique default gen_random_uuid(),
  issued timestamptz not null,
  primary key (owner, game)
);
-- Newest run first. Slots for missing metrics are kept as explicit NULLs so
-- they expire alongside the matching score, including on a score of zero.
create table if not exists internity_private.board_modes (
  owner uuid not null references internity_private.board_players(owner) on delete cascade,
  game text not null,
  scores numeric[] not null,
  accuracies numeric[] not null,
  reactions numeric[] not null,
  best numeric not null check (best between 0 and 100),
  primary key (owner, game),
  check (cardinality(scores) between 1 and 3
    and cardinality(accuracies) = cardinality(scores)
    and cardinality(reactions) = cardinality(scores))
);
create index if not exists board_game_idx on internity_private.board_modes(game);
alter table internity_private.board_players enable row level security;
alter table internity_private.board_tickets enable row level security;
alter table internity_private.board_modes enable row level security;
revoke all on internity_private.board_players, internity_private.board_tickets,
  internity_private.board_modes from public, anon, authenticated, service_role;

create or replace function public.internity_board(
  p_action text, p_owner uuid default null, p_game text default 'overall',
  p_sort text default 'score', p_ticket uuid default null,
  p_score numeric default null, p_accuracy numeric default null,
  p_ms numeric default null, p_limit int default 50
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  games constant text[] := array['signal','filter','switch','trail','positions',
    'rotation','forecast','balloon','poker','safe'];
  speeds constant text[] := array['signal','filter','switch'];
  lifetime constant interval := interval '6 hours';
  cooldown constant interval := interval '2 seconds';
  minimum_seconds int;
  player internity_private.board_players%rowtype;
  request_time timestamptz;
  started timestamptz;
  counts jsonb;
  entries jsonb;
  personal jsonb;
begin
  if p_action is null or p_action not in ('read','join','leave','start','submit','claim')
    or p_game is null or (p_game<>'overall' and not (p_game=any(games)))
    or (p_action in ('start','submit','claim') and p_game='overall')
    or p_sort is null or p_sort not in ('score','accuracy','ms','best')
    or p_limit is null or p_limit not between 1 and 100 then
    return jsonb_build_object('state','invalid');
  end if;
  if p_action<>'read' then
    if p_owner is null then return jsonb_build_object('state','opted_out'); end if;
    -- One lock across modes, including first join and privacy deletion.
    perform pg_advisory_xact_lock(hashtextextended('internity-board:' || p_owner::text,0));
    if p_action='join' then
      if not exists(select 1 from auth.users where id=p_owner) then
        return jsonb_build_object('state','invalid');
      end if;
      -- Idempotent join. Retry a random alias collision without changing
      -- the existing player's name, high scores, or throttling windows.
      while not exists(select 1 from internity_private.board_players where owner=p_owner) loop
        insert into internity_private.board_players(owner) values(p_owner) on conflict do nothing;
      end loop;
    elsif p_action='leave' then
      delete from internity_private.board_players where owner=p_owner;
    end if;
  end if;
  select * into player from internity_private.board_players where owner=p_owner;
  if p_action in ('start','submit','claim') and player.owner is null then
    return jsonb_build_object('state','opted_out');
  end if;
  request_time := clock_timestamp();
  if p_action='start' then
    if request_time < player.last_start + cooldown then
      return jsonb_build_object('state','throttled');
    end if;
    update internity_private.board_players set last_start=request_time where owner=p_owner;
    -- Restarting a game replaces that game's outstanding ticket only.
    insert into internity_private.board_tickets(owner,game,issued)
      values(p_owner,p_game,request_time)
      on conflict(owner,game) do update set ticket=excluded.ticket, issued=excluded.issued
      returning ticket into p_ticket;
    return jsonb_build_object('state','ok','ticket',p_ticket,'expiresAt',request_time+lifetime);
  elsif p_action in ('submit','claim') then
    if p_action='submit' and (p_score is null or p_score not between 0 and 100
      or p_accuracy not between 0 and 100
      or (p_ms is not null and (
        not (p_game=any(speeds)) or p_accuracy=0 or
        p_ms not between 100 and (case p_game when 'signal' then 1000 when 'filter' then 1500 else 3000 end)
      ))) then
      return jsonb_build_object('state','invalid');
    end if;
    select issued into started from internity_private.board_tickets
      where owner=p_owner and game=p_game and ticket=p_ticket;
    if started is null then return jsonb_build_object('state','bad_ticket'); end if;
    if request_time >= started + lifetime then
      delete from internity_private.board_tickets where owner=p_owner and game=p_game;
      return jsonb_build_object('state','expired');
    end if;
    minimum_seconds := case p_game
      when 'signal' then 5 when 'filter' then 5 when 'switch' then 5
      when 'trail' then 7 when 'positions' then 6 when 'rotation' then 7
      when 'forecast' then 70 else 3 end;
    if request_time < started + make_interval(secs=>minimum_seconds) then
      return jsonb_build_object('state','too_soon');
    end if;
    if request_time < player.last_submit + cooldown then
      return jsonb_build_object('state','throttled');
    end if;
    -- A costly replay must first atomically exchange the browser ticket for
    -- a different secret, returned only to the server that claimed it.
    if p_action='claim' then
      update internity_private.board_tickets set ticket=gen_random_uuid()
        where owner=p_owner and game=p_game and ticket=p_ticket returning ticket into p_ticket;
      if not found then return jsonb_build_object('state','bad_ticket'); end if;
      return jsonb_build_object('state','ok','ticket',p_ticket);
    end if;
    -- Ticket consumption and all three metric windows commit together.
    delete from internity_private.board_tickets where owner=p_owner and game=p_game and ticket=p_ticket;
    if not found then return jsonb_build_object('state','bad_ticket'); end if;
    update internity_private.board_players set last_submit=request_time where owner=p_owner;
    insert into internity_private.board_modes as prior(owner,game,scores,accuracies,reactions,best)
      values(p_owner,p_game,array[p_score],array[p_accuracy],array[p_ms],p_score)
      on conflict(owner,game) do update set
        scores=excluded.scores || prior.scores[1:2],
        accuracies=excluded.accuracies || prior.accuracies[1:2],
        reactions=excluded.reactions || prior.reactions[1:2],
        best=greatest(prior.best,excluded.best);
  end if;

  select jsonb_object_agg(g.game,coalesce(cardinality(m.scores),0)) into counts
  from unnest(games) g(game)
  left join internity_private.board_modes m on m.owner=p_owner and m.game=g.game;

  -- Score each mode separately, then give every mode equal weight. Missing
  -- timings never become zero; a speed rank needs three measured reactions
  -- in the selected mode, or all nine reactions on the overall board.
  with per_mode as (
    select m.owner, m.game, m.best, cardinality(m.scores) as runs,
      (select avg(x) from unnest(m.scores) x) as score,
      case when array_position(m.accuracies,null) is null
        then (select avg(x) from unnest(m.accuracies) x) end as accuracy,
      case when cardinality(m.reactions)=3 and array_position(m.reactions,null) is null
        then (select avg(x) from unnest(m.reactions) x) end as ms
    from internity_private.board_modes m
    where (p_game='overall' or m.game=p_game)
      and (m.owner=p_owner or cardinality(m.scores)=3)
  ), aggregate_scores as (
    select owner,
      count(*)=case when p_game='overall' then cardinality(games) else 1 end
        and min(runs)=3 as eligible,
      round(avg(score),2) as score, round(avg(best),2) as best,
      round(avg(accuracy),2) as accuracy,
      case when count(ms)=case when p_game='overall' then cardinality(speeds) else 1 end
        then round(avg(ms),2) end as ms,
      jsonb_object_agg(game,round(score,2)) as modes
    from per_mode group by owner
  ), with_sort as (
    select a.*, case p_sort when 'ms' then -ms when 'accuracy' then accuracy
      when 'best' then best else score end as sort_key
    from aggregate_scores a
  ), ranked as (
    select s.*, b.player_name, coalesce(s.owner=p_owner,false) as mine,
      case when eligible and sort_key is not null then
        rank() over (order by eligible desc, sort_key desc nulls last, score desc, accuracy desc nulls last)
      end as position
    from with_sort s join internity_private.board_players b on b.owner=s.owner
  ), results as (
    select position,player_name,mine,jsonb_build_object(
      'name',player_name,'rank',position,'mine',mine,'score',score,
      'accuracy',accuracy,'ms',ms,'best',best,'modes',modes
    ) as item from ranked
    where mine or position is not null
  )
  select
    coalesce((select jsonb_agg(item order by position,player_name) from
      (select * from results where position is not null order by position,player_name limit p_limit) top_rows),'[]'::jsonb),
    (select item from results where mine)
    into entries,personal;
  return jsonb_build_object('state','ok','optedIn',player.owner is not null,
    'name', player.player_name, 'counts', counts, 'rows', entries, 'self', personal);
end $$;
revoke all on function public.internity_board(text,uuid,text,text,uuid,numeric,numeric,numeric,int)
  from public, anon, authenticated;
grant execute on function public.internity_board(text,uuid,text,text,uuid,numeric,numeric,numeric,int)
  to service_role;
commit;
