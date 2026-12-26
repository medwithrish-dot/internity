import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
test("migration, ownership boundary, profile protection and atomic quotas", async () => {
  const db = new PGlite();
  await db.exec(
    "create role anon;create role authenticated;create role service_role bypassrls;create schema auth;create table auth.users(id uuid primary key);create table profiles(id uuid primary key, plan text);create table question_attempts(id uuid,user_id uuid);create function auth.uid() returns uuid language sql as $$ select current_setting('test.uid', true)::uuid $$;grant usage on schema auth to authenticated;grant select on profiles,question_attempts to authenticated;create policy profile_read on profiles for select to authenticated using(true);create policy attempt_read on question_attempts for select to authenticated using(true);",
  );
  await db.exec(readFileSync("supabase/internity.sql", "utf8"));
  const id = crypto.randomUUID();
  await db.exec("insert into auth.users values('" + id + "')");
  assert.equal(
    (await db.query("select plan from profiles")).rows[0].plan,
    "free",
  );
  const other = crypto.randomUUID();
  await db.query("insert into auth.users values($1)", [other]);
  await db.query(
    "insert into question_attempts values(gen_random_uuid(),$1),(gen_random_uuid(),$2)",
    [id, other],
  );
  await db.exec("set role service_role");
  const start = () => {
    const sid = crypto.randomUUID();
    return db.query("select start_prep($1,$2,$3,4,7)", [
      id,
      sid,
      JSON.stringify({ id: sid, rev: 0 }),
    ]);
  };
  await start();
  await assert.rejects(start, /daily_limit/);
  await db.query("update prep_usage set starts=100 where owner=$1", [id]);
  const paidStart = (cap) =>
    db.query("select start_prep($1,gen_random_uuid(),'{}',40,$2)", [id, cap]);
  await assert.rejects(paidStart(-1), /daily_limit/);
  await paidStart(-2);
  await db.query("select reserve_coaching($1,$2,1)", [id, crypto.randomUUID()]);
  await assert.rejects(
    db.query("select reserve_coaching($1,$2,1)", [id, crypto.randomUUID()]),
    /quota/,
  );
  await db.query(
    "insert into prep_notebooks(owner,revision,payload) values($1,1,$2)",
    [id, { rev: 1, items: [] }],
  );
  assert.equal(
    (
      await db.query(
        "update prep_notebooks set revision=2 where owner=$1 and revision=0 returning revision",
        [id],
      )
    ).rows.length,
    0,
  );
  await db.exec("set role authenticated");
  await assert.rejects(
    db.query("select * from prep_notebooks"),
    /permission denied/,
  );
  for (const user of [id, other]) {
    await db.query("select set_config('test.uid',$1,false)", [user]);
    assert.deepEqual((await db.query("select id from profiles")).rows, [
      { id: user },
    ]);
    assert.deepEqual(
      (await db.query("select user_id from question_attempts")).rows,
      [{ user_id: user }],
    );
  }
  await assert.rejects(
    db.query("select * from prep_content"),
    /permission denied/,
  );
  await assert.rejects(
    db.query("select * from prep_sessions"),
    /permission denied/,
  );
  await assert.rejects(
    db.query("update profiles set plan='premium'"),
    /permission denied/,
  );
  await assert.rejects(start, /permission denied/);
  await db.close();
});
test("new Supabase schema and repeat migration create free accounts", async () => {
  const db = new PGlite();
  try {
    await db.exec(
      "create role anon;create role authenticated;create role service_role bypassrls;create schema auth;create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql as $$ select null::uuid $$;",
    );
    const migration = readFileSync("supabase/internity.sql", "utf8");
    await db.exec(migration);
    await db.exec(migration);
    const id = crypto.randomUUID();
    await db.query("insert into auth.users values($1)", [id]);
    assert.equal(
      (await db.query("select plan from profiles where id=$1", [id])).rows[0]
        .plan,
      "free",
    );
  } finally {
    await db.close();
  }
});
