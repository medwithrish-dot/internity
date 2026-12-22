// Isolated production-build fixture. The browser only connects to loopback.
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { once } from "node:events";
import { chromium } from "playwright-core";
const port = 34127;
const baseURL = "http://127.0.0.1:3212",
  api = "http://127.0.0.1:" + port;
if (
  process.env.NEXT_PUBLIC_SUPABASE_URL !== api ||
  process.env.SUPABASE_SERVICE_ROLE_KEY !== "fixture-only-admin" ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== "fixture-only-guest"
)
  throw Error(
    "Build and run with the loopback fixture environment in README.md.",
  );
const user = {
  id: crypto.randomUUID(),
  email: "student@example.test",
  aud: "authenticated",
  role: "authenticated",
  user_metadata: {},
  app_metadata: { provider: "email" },
  created_at: new Date().toISOString(),
};
const events = [];
const editorId = crypto.randomUUID();
const reviewRows = [];
let profilePlan = "premium";
let notebookRow;
const server = createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", baseURL);
  res.setHeader(
    "Access-Control-Allow-Headers",
    req.headers["access-control-request-headers"] || "*",
  );
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,OPTIONS");
  res.setHeader("Content-Type", "application/json");
  if (req.method === "OPTIONS") return res.end();
  const url = new URL(req.url, api);
  const path = url.pathname.split("/").pop();
  let buf = "";
  for await (const chunk of req) buf += chunk;
  const payload = buf ? JSON.parse(buf) : {};
  events.push({
    path,
    method: req.method,
    redirect: url.searchParams.get("redirect_to"),
    pkce: !!payload.code_verifier,
  });
  const reply = (data) => res.end(JSON.stringify(data));
  if (path === "token")
    return reply({
      access_token: "local-test-token",
      token_type: "bearer",
      expires_in: 3600,
      refresh_token: "local-test-refresh",
      user,
    });
  if (path === "signup" || path === "user") return reply(user);
  if (["logout", "recover", "resend"].includes(path)) return reply({});
  if (path === "profiles") return reply([{ plan: profilePlan }]);
  if (path === "coaching_usage" && req.method === "HEAD") {
    res.setHeader("Content-Range", "*/0");
    return res.end();
  }
  if (["coaching_usage", "reserve_coaching"].includes(path)) return reply(null);
  if (path === "prep_notebooks") {
    if (req.method === "GET") return reply(notebookRow ? [notebookRow] : []);
    if (req.method === "POST" || req.method === "PATCH") {
      assert.equal(payload.revision, (notebookRow?.revision ?? 0) + 1);
      notebookRow = payload;
      return reply([{ revision: payload.revision }]);
    }
  }
  if (path === "prep_sessions") return reply([]);
  if (path === "prep_content") {
    if (req.method === "GET")
      return reply(reviewRows.slice().sort((a, b) => b.revision - a.revision));
    if (req.method === "POST") {
      const batch = Array.isArray(payload) ? payload : [payload];
      for (const row of batch) assert.equal(row.author, editorId);
      reviewRows.push(...batch);
      return reply(null);
    }
  }
  if (path === "question_attempts") {
    res.setHeader("Content-Range", "*/0");
    return res.end();
  }
  res.statusCode = 404;
  reply({ message: "Unknown fixture route" });
});
server.listen(port, "127.0.0.1");
await once(server, "listening");
const app = spawn(
  process.execPath,
  [
    "--import",
    "./tests/fixture-fetch.mjs",
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    "3212",
  ],
  {
    windowsHide: true,
    stdio: "inherit",
    env: {
      ...process.env,
      INTERNITY_AI_MODEL: "local-fixture",
      INTERNITY_AI_MONTHLY_LIMIT: "3",
      OPENAI_API_KEY: "local-fixture",
      INTERNITY_CHECKOUT: "disabled",
      INTERNITY_LOCAL: "0",
      INTERNITY_EDITOR_IDS: editorId,
    },
  },
);
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ baseURL });
await page.route("**/*", (route) =>
  [baseURL, api].includes(new URL(route.request().url()).origin)
    ? route.continue()
    : (console.log("Blocked", new URL(route.request().url()).origin),
      route.abort()),
);
page.setDefaultTimeout(9000);
const btn = (name) => page.getByRole("button", { name, exact: true });
const password = "test-only-fictional-01";
const email = () => page.locator("[name=email]").fill(user.email);
const fillPw = () => page.locator("#password").fill(password);
try {
  for (let i = 0; i < 40; i++) {
    if (app.exitCode !== null) throw Error("Start failed");
    if (await fetch(baseURL + "/signup").catch(() => null)) break;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  await page.goto("/signup");
  await email();
  await fillPw();
  await page.getByLabel("Confirm password").fill("different-value");
  await page.getByRole("checkbox").check();
  await btn("Create account").click();
  await page.getByText("Passwords do not match.").waitFor();
  await page.getByLabel("Confirm password").fill(password);
  await btn("Create account").click();
  await page.getByText("Check your inbox").waitFor();
  assert.equal(
    events.find((x) => x.path === "signup").redirect,
    baseURL + "/auth/callback",
  );
  await page.goto("/auth/callback?code=example");
  await page.waitForURL("**/onboarding");
  assert.ok(events.find((x) => x.path === "token").pkce);
  await page.goto("/account");
  await btn("Log out").click();
  await page.waitForURL("**/login");
  assert.equal(page.url(), baseURL + "/login");
  await page.locator("[name=email]").waitFor();
  await email();
  await fillPw();
  await btn("Log in").click();

  await page.waitForURL("**/dashboard");
  await page.goto("/forgot-password");
  await email();
  await btn("Send recovery email").click();
  await page.getByText("Check your inbox").waitFor();
  assert.equal(
    events.find((x) => x.path === "recover").redirect,
    baseURL + "/auth/callback?recovery=1",
  );
  await page.goto("/auth/callback?recovery=1&code=example");
  await page.waitForURL("**/reset-password");
  await fillPw();
  await page.getByLabel("Confirm password").fill(password);
  await btn("Update password").click();
  await page.waitForURL("**/dashboard");
  assert.ok(events.some((x) => x.path === "user" && x.method === "PUT"));
  await page.goto("/interviews/studio?q=motivation-0");
  await page
    .getByLabel("Answer or transcript")
    .fill(
      "I checked our sign-up list and confirmed a place for every student.",
    );
  await page.getByText(/3 AI reviews left/).click();
  const coach = btn("Request AI feedback · 3 left");
  assert.ok(await coach.isDisabled());
  assert.equal(events.filter((e) => e.path === "reserve_coaching").length, 0);
  await page.getByRole("checkbox").first().check();
  await coach.click();
  await page.getByText(/What did you check first/).waitFor();
  assert.equal(events.filter((e) => e.path === "reserve_coaching").length, 1);
  await page.getByText(/2 AI reviews left/).waitFor();
  await page.goto("/coding/challenges/ticket-budget");
  await page.locator(".cm-content").waitFor();
  await btn("Run tests").click();
  await page.getByText("2 / 4 passed").waitFor();
  console.log(
    "Production worker and simulated coaching request with quota, consent and follow-up passed.",
  );
  profilePlan = "free";
  await page.goto("/games?game=Priority%20Grid");
  await page.getByRole("link", { name: "Premium scores" }).waitFor();
  assert.equal(await btn("Start 12 scored rounds").count(), 0);
  await btn("Try 3 practice rounds").click();
  await page.locator(".jobsCue").waitFor();
  await page.keyboard.press("4");
  await btn("Continue").waitFor();
  const paidGame = await page.request.post("/api/attempts", {
    data: { action: "play", game: "Priority Grid" },
  });
  assert.equal(paidGame.status(), 400);
  await page.goto("/coding/course/decisions");
  await page.getByText("Try the free section").waitFor();
  assert.ok(!(await page.content()).includes("Workshop entry"));
  const rejected = await page.request.post("/api/course", {
    data: { slug: "decisions", action: "notes" },
  });
  assert.equal(rejected.status(), 403);
  profilePlan = "premium";
  const { course } = await import("../lib/course.ts");
  const solve = async (code) => {
    await page.locator(".cm-content").click();
    await page.keyboard.press("Control+a");
    await page.keyboard.insertText(code);
  };
  await page.goto("/coding/course/functions");
  for (const [i, section] of course.entries()) {
    await page
      .getByRole("heading", { level: 1, name: section.title, exact: true })
      .waitFor();
    await btn("Continue to practice").click();
    await solve(section.practice.solution);
    await btn("Run tests").click();
    await btn("Start mock test").click();
    for (const [j, q] of section.questions.entries()) {
      await page
        .locator(".courseQuestion")
        .nth(j)
        .getByRole("radio")
        .nth(q.answer)
        .check();
    }
    await solve(section.mock.solution);
    await btn("Submit mock").click();
    await page.getByText("4 / 4 · Section passed").waitFor();
    if (i < course.length - 1)
      await page.getByText("Next section", { exact: true }).click();
  }
  await page.getByText("Browse projects", { exact: true }).waitFor();
  await page.goto("/coding/course");
  await page.getByText("8 of 8 sections passed").waitFor();
  assert.equal(notebookRow.payload.items.length, 8);
  console.log(
    "Signed-in free restrictions and the full Premium course in the production build passed.",
  );
  await page.goto("/auth/callback?error=expired");
  await page.getByText(/This link is invalid/).waitFor();
  const content = (data) => page.request.post("/api/content", { data });
  assert.equal((await content({})).status(), 403);
  user.id = editorId;
  await page.goto("/admin/content");
  await page.getByLabel("Find material").fill("network’s April jobs");
  await page.getByRole("checkbox", { name: /Hard.*Advanced data/ }).check();
  await page.getByLabel("Difficulty for selected material").selectOption("1");
  await page.getByLabel("Review source and reason").fill("Fixture review");
  await page.getByText(/Hard → Medium/).waitFor();
  const request = page.waitForResponse((r) => r.url().endsWith("/api/content"));
  await btn("Approve and publish").click();
  assert.ok((await request).ok());
  assert.equal(reviewRows[0].item.level, 1);
  const { jsonSample, csvSample } = await import("../lib/importContent.ts");
  for (const upload of [csvSample, jsonSample]) {
    assert.equal((await (await content({ upload })).json()).added, 1);
    assert.equal((await (await content({ upload })).json()).skipped, 1);
  }
  assert.equal(reviewRows.length, 3);
  console.log(
    "Founder authorisation, difficulty preview, publication and idempotent draft imports passed.",
  );
  console.log(
    "Supabase SDK with loopback fixtures passed signup, PKCE, logout, login, recovery, password update and expired callback.",
  );
} catch (e) {
  console.log(
    page.url(),
    (
      await page
        .locator("main")
        .innerText({ timeout: 1500 })
        .catch(() => "")
    ).slice(-420),
    events.map((x) => x.path),
  );
  throw e;
} finally {
  await browser.close();
  app.kill();
  server.close();
  server.closeAllConnections();
}
