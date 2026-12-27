import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await b.newPage({
    baseURL: process.argv[2] ?? "http://127.0.0.1:3210",
    viewport: { width: 360, height: 810 },
    reducedMotion: "reduce",
  });
  const errors = [];
  const saves = [];
  const privateText =
    /return lo if lo < len\(times\) else -1|Treat len\(times\) as the initial right boundary/;
  const responses = [];
  p.on("response", (response) => {
    if (
      !response.ok() ||
      !["script", "document"].includes(response.request().resourceType())
    )
      return;
    responses.push(
      response.text().then(
        (text) => (privateText.test(text) ? response.url() : null),
        () => null,
      ),
    );
  });
  p.on("request", (r) => {
    if (r.method() === "POST" && new URL(r.url()).pathname === "/api/notebook")
      saves.push(r.postDataJSON());
  });
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") console.log("error", m.text().slice(-200));
  });
  p.setDefaultTimeout(30000);
  const fit = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Layout " + p.url(),
    );
  await p.goto("/coding/python");
  await p.getByText("What gets printed?").waitFor();
  assert.equal(await p.locator("main select option").count(), 10);
  assert.doesNotMatch(await p.locator("main").innerText(), /JavaScript/i);
  await p.locator("main select").selectOption("9");
  await p.getByText("Lesson 10 of 10").waitFor();
  await p.locator("main select").selectOption("0");
  await p.getByText("Lesson 1 of 10").waitFor();
  const canSync = !(await p.locator("main").innerText()).includes(
    "solved in this browser",
  );
  await fit();
  await p.getByRole("button", { name: "11", exact: true }).click();
  await p.getByText("Correct", { exact: true }).waitFor();
  await p.getByText("Write code", { exact: true }).click();
  const editor = p.locator(".cm-content");
  await editor.waitFor();
  await fit();
  await editor.focus();
  await p.keyboard.press("Control+a");
  await p.keyboard.insertText(
    "def solve(budget, people):\n    return budget // people",
  );
  await p.locator("[data-run]").click();
  await p
    .getByText("All tests passed")
    .waitFor()
    .catch(async (e) => {
      console.log((await p.locator(".testPanel").innerText()).slice(-410));
      throw e;
    });
  await fit();
  await p
    .locator("button:enabled")
    .filter({ hasText: "Mark unsolved" })
    .waitFor();
  if (canSync)
    assert.deepEqual(saves, [
      { kind: "code", id: "ticket-budget", value: true, rev: 0 },
    ]);
  else assert.deepEqual(saves, []);
  console.log("Python passed, URL", p.url());
  if (canSync)
    await p.evaluate(() =>
      localStorage.removeItem("internity.python.solved.v1"),
    );
  await p.goto("/coding/python");
  await p.getByText(/1 of \d+ solved/).waitFor();
  await p.setViewportSize({ width: 1280, height: 850 });
  await p.goto("/coding/challenges?track=2");
  await p
    .getByRole("button", { name: "Interview patterns", pressed: true })
    .waitFor();
  assert.equal(new URL(p.url()).pathname, "/coding/python");
  assert.equal(new URL(p.url()).search, "?track=2");
  const challenge = p.locator('main a[href="/coding/python/first-quote"]');
  assert.match(await challenge.innerText(), /Premium/);
  await p.goto("/coding/challenges/first-quote?tag=a&tag=b");
  await p.getByRole("heading", { name: "Premium challenge" }).waitFor();
  assert.equal(new URL(p.url()).pathname, "/coding/python/first-quote");
  assert.equal(new URL(p.url()).search, "?tag=a&tag=b");
  assert.equal(await editor.count(), 0);
  assert.doesNotMatch(await p.content(), privateText);
  await p.getByRole("link", { name: /Try a free challenge/ }).click();
  await editor.waitFor();
  await fit();
  await editor.focus();
  await p.keyboard.press("Control+a");
  await p.keyboard.insertText(
    "def solve(times, order):\n    while True:\n        pass",
  );
  await p.locator("[data-run]").click();
  await p.getByRole("button", { name: "Stop run" }).click();
  await p.locator('[aria-label="Python solution"]').waitFor();
  await p.locator("[data-run]").click();
  await p.getByText(/The runner stopped/).waitFor();
  assert.deepEqual((await Promise.all(responses)).filter(Boolean), []);
  console.log(
    "Free samples, completion, premium preview, cancellation and redirects passed",
  );
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
