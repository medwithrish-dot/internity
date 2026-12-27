import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { PGlite } from "@electric-sql/pglite";
import {
  allowSession,
  sessionAction,
  sessionRoute,
} from "../lib/sessionPolicy.ts";

test("billing and sign-out remain available, prefetches never exempt API requests", () => {
  const prefetch = new Headers({ "next-router-prefetch": "1" });
  assert.equal(sessionAction("/games", "GET", prefetch), "check");
  assert.equal(sessionAction("/games", "GET", new Headers()), "use");
  assert.equal(sessionAction("/api/attempts", "POST", prefetch), "use");
  assert.equal(sessionAction("/api/notebook", "GET", prefetch), "use");
  for (const path of [
    "/",
    "/account",
    "/pricing",
    "/learn/cv",
    "/learn/courses",
    "/guides/cv-ats",
    "/coding/course/decisions",
    "/coding/lessons",
    "/coding/python",
    "/plan",
  ]) {
    assert.equal(sessionAction(path, "GET", new Headers()), "check");
    assert.equal(allowSession("full", path), false);
    assert.equal(allowSession("limited", path), true);
  }
  for (const path of [
    "/account/devices",
    "/api/account/access",
    "/login",
    "/auth/signout",
  ])
    assert.ok(allowSession("full", path));
  for (const path of [
    "/account",
    "/account/devices",
    "/auth/signout",
    "/api/stripe/portal",
    "/pricing",
  ]) {
    assert.ok(allowSession("limited", path));
  }
  for (const state of ["expired", "removed", "unavailable"]) {
    assert.equal(allowSession(state, "/api/export"), false);
    assert.ok(allowSession(state, "/account/devices"));
  }
  for (const path of [
    "/games",
    "/api/attempts",
    "/api/course",
    "/coding/python/doors",
    "/plan/assessment",
    "/plan/interview",
    "/practice/",
  ]) {
    assert.equal(sessionRoute(path), "metered");
    for (const state of [
      "expired",
      "removed",
      "full",
      "limited",
      "unavailable",
    ])
      assert.equal(allowSession(state, path), false);
  }
});

test("account time is shared, survives refresh, respects London midnight and gates removed sessions", async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role bypassrls;
    create schema auth;
    create table auth.users(id uuid primary key);
    create table auth.sessions(id uuid primary key, user_id uuid,not_after timestamptz);
    create table public.profiles(id uuid primary key, plan text);
    create table public.prep_notebooks(owner text primary key);
  `);
  const sql = readFileSync("supabase/account_sessions.sql", "utf8");
  await db.exec(sql);
  // Replace only the clock in a second application, so daylight saving and
  // overlapping requests can be checked without sleeps or a caller-set time.
  await db.exec(
    sql.replaceAll(
      "clock_timestamp()",
      "current_setting('test.instant')::timestamptz",
    ),
  );
  const time = (instant) =>
    db.query("select set_config('test.instant',$1,false)", [instant]);
  await time("2026-07-03 12:10:00+00");
  const user = crypto.randomUUID(),
    other = crypto.randomUUID();
  await db.query("insert into auth.users values ($1), ($2)", [user, other]);
  await db.query("insert into profiles values ($1,'free'), ($2,'premium')", [
    user,
    other,
  ]);
  const sessions = Array.from({ length: 8 }, () => crypto.randomUUID());
  for (const [i, session] of sessions.entries())
    await db.query("insert into auth.sessions values ($1,$2,null)", [
      session,
      i === 7 ? other : user,
    ]);
  async function access(i, action = "use", remove = null, owner = user) {
    const result = await db.query(
      "select public.internity_access($1,$2,$3,$4) as report",
      [owner, sessions[i], action, remove],
    );
    return result.rows[0].report;
  }
  for (const role of ["anon", "authenticated"]) {
    await db.exec("set role " + role);
    await assert.rejects(access(0), /permission denied/);
    await assert.rejects(
      db.query("select * from internity_private.daily_time"),
      /permission denied/,
    );
  }
  await db.exec("set role service_role");
  assert.equal((await access(7)).state, "expired");
  assert.equal((await access(0, "check")).remaining, 7200);
  const initial = await access(0, "devices");
  assert.equal(initial.devices.length, 1);
  assert.equal(initial.remaining, 7200);
  assert.ok(!JSON.stringify(initial).includes(sessions[0]));
  assert.equal((await access(0)).remaining, 7185);
  assert.equal((await access(0)).remaining, 7185);
  await time("2026-07-03 12:10:09+00");
  assert.equal((await access(0)).remaining, 7176);
  assert.equal((await access(1)).remaining, 7161);
  assert.equal((await access(2)).state, "full");
  assert.equal(
    (await access(7, "remove", initial.devices[0].id, other)).devices.length,
    1,
  );
  assert.equal((await access(0, "check")).state, "ok");
  assert.equal((await access(2, "remove", initial.devices[0].id)).state, "ok");
  assert.equal((await access(0)).state, "removed");
  const report = await access(2, "devices");
  assert.equal(
    (await access(0, "remove", report.devices[0].id)).state,
    "removed",
  );
  await db.exec("reset role");
  await db.query(
    "update internity_private.daily_time set used_seconds=7198 where owner=$1",
    [user],
  );
  await time("2026-07-03 12:11:00+00");
  assert.equal((await access(2)).covered, 2);
  assert.equal((await access(1)).state, "limited");
  await time("2026-07-03 12:11:02+00");
  assert.equal((await access(2)).state, "limited");
  const grant =
    "premium:account:" + createHash("sha256").update(user).digest("hex");
  await db.query("insert into prep_notebooks values ($1)", [grant]);
  assert.equal((await access(2)).state, "ok");
  assert.equal((await access(1)).remaining, null);
  assert.equal((await access(3, "check")).state, "full");
  await db.query("delete from prep_notebooks where owner=$1", [grant]);
  assert.equal((await access(2)).state, "limited");
  await time("2026-07-03 23:00:00+00");
  assert.equal((await access(2)).remaining, 7185);
  await time("2026-07-04 22:59:55+00");
  assert.equal((await access(2)).covered, 5);
  await db.query("update profiles set plan='premium' where id=$1", [user]);
  for (const i of [1, 2]) {
    const data = await access(i);
    assert.equal(data.state, "ok");
    assert.equal(data.remaining, null);
    assert.equal(data.slots, 2);
  }
  assert.equal((await access(6)).state, "full");
  await db.query("delete from auth.sessions where id=$1", [sessions[1]]);
  assert.equal((await access(1)).state, "expired");
  assert.equal((await access(6)).state, "ok");
  await time("2026-07-04 23:00:00+00");
  await access(2);
  await db.query("update profiles set plan='free' where id=$1", [user]);
  const after = await access(2, "devices");
  assert.equal(after.devices.length, 2);
  assert.equal(after.remaining, 7200);
  await db.query(
    "update auth.sessions set not_after='2026-07-04 23:00:00+00' where id=$1",
    [sessions[2]],
  );
  assert.equal((await access(2)).state, "expired");
});
