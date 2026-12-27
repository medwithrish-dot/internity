import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { catalog } from "../components/arcade/catalog.js";

const minimum = {
  signal: 5,
  filter: 5,
  switch: 5,
  trail: 7,
  positions: 6,
  rotation: 7,
  forecast: 70,
  balloon: 3,
  poker: 3,
  safe: 3,
};
const games = Object.keys(minimum);

test("opt-in game standings and server-issued tickets", async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  assert.deepEqual(new Set(catalog.map((g) => g.id)), new Set(games));
  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role bypassrls;
    create schema auth;
    create table auth.users(id uuid primary key);
  `);
  const sql = readFileSync("supabase/leaderboard.sql", "utf8");
  await db.exec(sql);
  // The real function trusts the database clock only. Replace it on reapply
  // in this disposable database to test exact expiry and cooldown boundaries.
  await db.exec(
    sql.replaceAll(
      "clock_timestamp()",
      "current_setting('test.instant')::timestamptz",
    ),
  );
  const [a, b, c, d] = Array.from({ length: 4 }, () => crypto.randomUUID());
  await db.query("insert into auth.users values ($1),($2),($3),($4)", [
    a,
    b,
    c,
    d,
  ]);
  let now = Date.UTC(2026, 0, 1);
  async function advance(seconds) {
    now += seconds * 1000;
    await db.query("select set_config('test.instant',$1,false)", [
      new Date(now).toISOString(),
    ]);
  }
  await advance(0);
  async function rpc(
    action,
    owner = null,
    game = "overall",
    {
      sort = "score",
      ticket = null,
      score = null,
      accuracy = null,
      ms = null,
      limit = 50,
    } = {},
  ) {
    const result = await db.query(
      "select public.internity_board($1,$2,$3,$4,$5,$6,$7,$8,$9) as response",
      [action, owner, game, sort, ticket, score, accuracy, ms, limit],
    );
    return result.rows[0].response;
  }
  async function run(owner, game, score, accuracy = null, ms = null) {
    await advance(2);
    const issued = await rpc("start", owner, game);
    assert.equal(issued.state, "ok");
    await advance(minimum[game]);
    const board = await rpc("submit", owner, game, {
      ticket: issued.ticket,
      score,
      accuracy,
      ms,
    });
    assert.equal(board.state, "ok");
    return board;
  }
  let originalAlias;

  await t.test(
    "only service_role may call the RPC; no caller has direct table access",
    async () => {
      for (const role of ["anon", "authenticated", "service_role"]) {
        await db.exec("set role " + role);
        for (const table of ["board_players", "board_modes", "board_tickets"]) {
          await assert.rejects(
            db.query("select * from internity_private." + table),
            /permission denied/,
          );
        }
        if (role !== "service_role") {
          await assert.rejects(rpc("join", a), /permission denied/);
          await assert.rejects(rpc("read"), /permission denied/);
        }
      }
      const defaults = (
        await db.query("select public.internity_board('read') as board")
      ).rows[0].board;
      assert.deepEqual(defaults, {
        state: "ok",
        optedIn: false,
        name: null,
        counts: Object.fromEntries(games.map((k) => [k, 0])),
        self: null,
        rows: [],
      });
      assert.equal((await rpc("read", a)).optedIn, false);
      assert.equal((await rpc("join")).state, "opted_out");
      assert.equal((await rpc("start", a, "signal")).state, "opted_out");
      assert.equal(
        (await rpc("submit", b, "forecast", { score: 90 })).state,
        "opted_out",
      );
      for (const trial of [
        rpc("unrecognised", a),
        rpc("start", a, "bogus"),
        rpc("start", a, "overall"),
        rpc("join", crypto.randomUUID()),
        rpc("read", a, "signal", { sort: "last_seen" }),
        rpc("read", a, "signal", { limit: 101 }),
        rpc("read", a, "signal", { limit: 0 }),
      ])
        assert.equal((await trial).state, "invalid");
      const aliases = [];
      for (const id of [a, b, c, d]) {
        const profile = await rpc("join", id);
        assert.match(profile.name, /^Player [A-F0-9]{12}$/);
        assert.equal(profile.optedIn, true);
        assert.equal(profile.name, (await rpc("join", id)).name);
        aliases.push(profile.name);
      }
      assert.equal(new Set(aliases).size, 4);
      originalAlias = aliases[0];
    },
  );

  await t.test(
    "only the server holding a claimed ticket can finish a replay",
    async () => {
      const { ticket } = await rpc("start", d, "poker");
      assert.equal(
        (await rpc("claim", d, "poker", { ticket })).state,
        "too_soon",
      );
      await advance(4);
      const [one, two] = await Promise.all([
        rpc("claim", d, "poker", { ticket }),
        rpc("claim", d, "poker", { ticket }),
      ]);
      assert.deepEqual([one.state, two.state].sort(), ["bad_ticket", "ok"]);
      const next = one.ticket || two.ticket;
      assert.notEqual(next, ticket);
      assert.equal(
        (await rpc("submit", d, "poker", { ticket, score: 80, accuracy: 80 }))
          .state,
        "bad_ticket",
      );
      assert.equal(
        (
          await rpc("submit", d, "poker", {
            ticket: next,
            score: 80,
            accuracy: 80,
          })
        ).state,
        "ok",
      );
      await rpc("leave", d);
      await rpc("join", d);
      await advance(3);
    },
  );
  await t.test(
    "tickets bind game and player, reject replays and enforce timing and input bounds",
    async () => {
      const old = await rpc("start", a, "signal");
      assert.equal(new Date(old.expiresAt).getTime(), now + 6 * 60 * 60 * 1000);
      assert.equal((await rpc("start", a, "filter")).state, "throttled");
      await advance(2);
      const { ticket } = await rpc("start", a, "signal");
      const input = { ticket, score: 100, accuracy: 100, ms: 200 };
      assert.notEqual(ticket, old.ticket);
      assert.equal(
        (await rpc("submit", a, "signal", { ...input, ticket: old.ticket }))
          .state,
        "bad_ticket",
      );
      assert.equal(
        (await rpc("submit", b, "signal", input)).state,
        "bad_ticket",
      );
      assert.equal(
        (await rpc("submit", a, "filter", input)).state,
        "bad_ticket",
      );
      for (const bad of [
        { score: null },
        { score: -1 },
        { score: 101 },
        { accuracy: 101 },
        { accuracy: -1 },
        { accuracy: 0 },
        { ms: 99 },
        { ms: 1001 },
      ])
        assert.equal(
          (await rpc("submit", a, "signal", { ...input, ...bad })).state,
          "invalid",
        );
      await advance(4);
      assert.equal((await rpc("submit", a, "signal", input)).state, "too_soon");
      await advance(1);
      const two = await Promise.all([
        rpc("submit", a, "signal", input),
        rpc("submit", a, "signal", input),
      ]);
      assert.deepEqual(two.map((x) => x.state).sort(), ["bad_ticket", "ok"]);
      const result = two.find((x) => x.state === "ok");
      assert.equal(result.counts.signal, 1);
      assert.equal(result.self.rank, null);
      assert.equal(result.self.ms, null);
      assert.deepEqual(result.rows, []);
      assert.equal((await rpc("read", null, "signal")).rows.length, 0);
      const expired = await rpc("start", b, "balloon");
      await advance(6 * 3600);
      assert.equal(
        (
          await rpc("submit", b, "balloon", {
            score: 70,
            ticket: expired.ticket,
          })
        ).state,
        "expired",
      );
      const first = await rpc("start", c, "safe");
      await advance(2);
      const second = await rpc("start", c, "forecast");
      await advance(69);
      assert.equal(
        (
          await rpc("submit", c, "forecast", {
            score: 10,
            ticket: second.ticket,
          })
        ).state,
        "too_soon",
      );
      await advance(1);
      assert.equal(
        (
          await rpc("submit", c, "safe", {
            score: 30,
            ticket: first.ticket,
            ms: 120,
          })
        ).state,
        "invalid",
      );
      assert.equal(
        (await rpc("submit", c, "safe", { score: 30, ticket: first.ticket }))
          .state,
        "ok",
      );
      assert.equal(
        (
          await rpc("submit", c, "forecast", {
            score: 10,
            ticket: second.ticket,
          })
        ).state,
        "throttled",
      );
      await advance(2);
      assert.equal(
        (
          await rpc("submit", c, "forecast", {
            score: 10,
            ticket: second.ticket,
          })
        ).state,
        "ok",
      );
    },
  );

  await t.test(
    "the fourth run evicts the oldest metrics, preserving the player's best",
    async () => {
      await run(a, "signal", 40, 60, 300);
      const first = await run(a, "signal", 60, 90, 450);
      assert.equal(first.self.rank, 1);
      assert.equal(first.self.score, 66.67);
      assert.equal(first.self.accuracy, 83.33);
      assert.equal(first.self.ms, 316.67);
      const next = await run(a, "signal", 80, 75, 600);
      assert.equal(next.counts.signal, 3);
      assert.equal(next.rows.length, 1);
      assert.deepEqual(next.self, {
        mine: true,
        rank: 1,
        name: originalAlias,
        score: 60,
        accuracy: 75,
        ms: 450,
        best: 100,
        modes: { signal: 60 },
      });
      const provisional = await rpc("read", a);
      assert.deepEqual(provisional.rows, []);
      assert.deepEqual(provisional.self.modes, { signal: 60 });
      assert.equal(provisional.self.rank, null);
      const pub = await rpc("read", null, "signal");
      assert.deepEqual(pub.rows, [{ ...next.self, mine: false }]);
      assert.ok(!JSON.stringify(pub).includes(a));
      assert.equal(pub.self, null);
      assert.equal(pub.counts.signal, 0);
      const missing = await run(d, "signal", 0, 0);
      assert.equal(missing.self.score, 0);
      await run(d, "signal", 50, 50, 210);
      const incomplete = await run(d, "signal", 60, 60, 310);
      assert.equal(incomplete.self.ms, null);
      assert.deepEqual(
        (await rpc("read", d, "signal", { sort: "ms" })).rows.map(
          (row) => row.name,
        ),
        [originalAlias],
      );
      const complete = await run(d, "signal", 70, 70, 500);
      assert.equal(complete.self.ms, 340);
    },
  );

  await t.test(
    "all rankings use measured results, apply secondary keys and retain self below the cutoff",
    async () => {
      for (let i = 0; i < 3; i++) {
        await run(b, "signal", 80, 75, 450);
        await run(c, "signal", 60, 90, 450);
      }
      async function ranked(sort, limit = 50) {
        return rpc("read", a, "signal", { sort, limit });
      }
      assert.deepEqual(
        (await ranked("score")).rows.map((q) => q.accuracy),
        [75, 90, 75, 60],
      );
      assert.deepEqual(
        (await ranked("accuracy")).rows.map((q) => q.score),
        [60, 80, 60, 60],
      );
      assert.deepEqual(
        (await ranked("ms")).rows.map((q) => [q.ms, q.score, q.accuracy]),
        [
          [340, 60, 60],
          [450, 80, 75],
          [450, 60, 90],
          [450, 60, 75],
        ],
      );
      assert.equal((await ranked("best")).self.rank, 1);
      const top = await ranked("score", 1);
      assert.equal(top.rows.length, 1);
      assert.equal(top.rows[0].mine, false);
      assert.equal(top.self.rank, 3);
      assert.equal(top.self.mine, true);
    },
  );

  await t.test(
    "overall requires three runs in every mode, equal weights and a full spider",
    async () => {
      for (const game of games.slice(1)) {
        const ms = game === "filter" ? 300 : game === "switch" ? 750 : null;
        for (let i = 0; i < 3; i++) {
          await run(a, game, 70, 80, ms);
          if (game !== games.at(-1) || i < 2)
            assert.equal((await rpc("read", a)).rows.length, 0);
        }
      }
      const overall = await rpc("read", a);
      assert.equal(overall.rows.length, 1);
      assert.equal(overall.self.rank, 1);
      assert.equal(overall.self.score, 69);
      assert.equal(overall.self.accuracy, 79.5);
      assert.equal(overall.self.ms, 500);
      assert.equal(overall.self.best, 73);
      assert.deepEqual(
        overall.self.modes,
        Object.fromEntries(
          games.map((game) => [game, game === "signal" ? 60 : 70]),
        ),
      );
      assert.ok(Object.values(overall.counts).every((value) => value === 3));
    },
  );

  await t.test(
    "opting out deletes scores, bests and pending tickets; account deletion cascades",
    async () => {
      const { ticket } = await rpc("start", a, "safe");
      const result = await rpc("leave", a);
      assert.equal(result.optedIn, false);
      assert.equal(result.name, null);
      assert.deepEqual(result.rows, []);
      assert.equal((await rpc("read", null, "signal")).rows.length, 3);
      const fresh = await rpc("join", a, "signal");
      assert.notEqual(fresh.name, originalAlias);
      assert.equal(fresh.self, null);
      assert.equal(fresh.counts.signal, 0);
      assert.equal(
        (await rpc("submit", a, "safe", { ticket, score: 80 })).state,
        "bad_ticket",
      );
      await db.exec("reset role");
      await db.query("delete from auth.users where id=$1", [b]);
      await db.exec("set role service_role");
      assert.equal((await rpc("read", null, "signal")).rows.length, 2);
    },
  );
});
