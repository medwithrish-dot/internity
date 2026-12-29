import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

test("Daily scores are isolated, service-only and protected against stale writes", async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role bypassrls;
    create table prep_notebooks(owner text primary key);
    insert into prep_notebooks values('unchanged');
    alter default privileges grant all on tables to anon, authenticated, service_role;
  `);
  const sql = readFileSync("supabase/daily.sql", "utf8");
  await db.exec(sql);
  assert.equal(
    (
      await db.query(
        "select relrowsecurity from pg_class where oid='public.internity_daily_v1'::regclass",
      )
    ).rows[0].relrowsecurity,
    true,
  );
  const board = "daily-board-v1:2026-12-29";
  const ticket = "daily-ticket-v1:abcdef0123456789abcdef01";
  const doc = (rev, data) => ({ rev, items: [], data });
  const insert = (owner, payload) =>
    db.query(
      "insert into internity_daily_v1(owner, revision, payload) values ($1,1,$2)",
      [owner, payload],
    );
  const read = () =>
    db.query(
      "select owner, revision, payload from internity_daily_v1 order by owner",
    );
  for (const role of ["anon", "authenticated"]) {
    await db.exec("set role " + role);
    await assert.rejects(read(), { code: "42501" });
    await assert.rejects(insert(board, doc(1, { rows: [] })), {
      code: "42501",
    });
  }
  await db.exec("set role service_role");
  await assert.rejects(insert("account-id", doc(1, { rows: [] })), {
    code: "23514",
  });
  await assert.rejects(insert(board, doc(2, { rows: [] })), { code: "23514" });
  await assert.rejects(insert(board, {}), { code: "23514" });
  const start = () =>
    insert(
      ticket,
      doc(1, {
        id: crypto.randomUUID(),
        day: "2026-12-29",
        started: Date.now(),
      }),
    );
  await start();
  await assert.rejects(start(), { code: "23505" });
  await insert(board, doc(1, { rows: [] }));
  const update = (rev, rows) =>
    db.query(
      "update internity_daily_v1 set revision=$1, payload=$2 where owner=$3 and revision=$4 returning revision",
      [rev + 1, doc(rev + 1, { rows }), board, rev],
    );
  const first = { player: "a", score: 40 };
  const second = { player: "b", score: 70 };
  assert.equal((await update(1, [first])).rows.length, 1);
  assert.equal((await update(1, [second])).rows.length, 0);
  const current = (await read()).rows[0];
  await update(current.revision, [...current.payload.data.rows, second]);
  const rows = (await read()).rows;
  assert.deepEqual(rows[0].payload.data.rows, [first, second]);
  assert.equal(rows[1].owner, ticket);
  assert.equal(rows[1].revision, 1);
  await assert.rejects(db.query("delete from internity_daily_v1"), {
    code: "42501",
  });
  await db.exec("reset role");
  assert.deepEqual((await db.query("select * from prep_notebooks")).rows, [
    { owner: "unchanged" },
  ]);
});
