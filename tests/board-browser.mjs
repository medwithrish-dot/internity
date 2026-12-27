import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { catalog } from "../components/arcade/catalog.js";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await browser.newPage({
    baseURL: process.argv[2] ?? "http://127.0.0.1:3210",
    viewport: { width: 375, height: 830 },
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error" && m.text().includes("hydrat"))
      errors.push(m.text().slice(0, 200));
  });
  const fit = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      p.url(),
    );
  await p.goto("/games?game=Signal%20Dock");
  await p.locator(".seg button").first().click();
  await p.locator(".launch").click();
  await p
    .locator("[data-standing]")
    .filter({ hasText: "Last 1" })
    .waitFor({ timeout: 24000 });
  await p
    .getByRole("link", { name: "Leaderboard", exact: false })
    .first()
    .click();
  await p.getByText(/1\/3 runs/).waitFor();
  await fit();
  await p.locator("main select").first().selectOption("overall");
  await p.getByText(/1\/30 runs/).waitFor();
  await fit();
  const modes = Object.fromEntries(catalog.map((g) => [g.id, 80])),
    counts = Object.fromEntries(catalog.map((g) => [g.id, 3]));
  const other = {
    rank: 1,
    score: 80,
    name: "Player 0123456789AB",
    mine: false,
    best: 99,
    accuracy: 92,
    ms: 262,
    modes,
  };
  let joined = false;
  await p.route("**/api/leaderboard?*", (route) => {
    const action = route.request().postDataJSON()?.action;
    if (action === "join") joined = true;
    if (action === "leave") joined = false;
    return route.fulfill({
      json: {
        state: "ok",
        signedIn: true,
        optedIn: joined,
        counts: joined ? counts : {},
        rows: [other],
        name: joined ? "Player ABCDEF012345" : null,
        self: joined
          ? { ...other, name: "Player ABCDEF012345", mine: true, rank: 51 }
          : null,
      },
    });
  });
  await p.reload();
  await p.getByRole("button", { name: "Join leaderboard" }).click();
  await p.getByText(/30\/30 runs/).waitFor();
  assert.equal(await p.locator("tbody tr").count(), 2);
  await p.locator("tbody button").first().click();
  await p.getByText("Back to my chart").waitFor();
  for (const width of [320, 768, 1280]) {
    await p.setViewportSize({ width, height: 820 });
    await fit();
  }
  await p.getByRole("button", { name: "Leave leaderboard" }).click();
  await p.getByRole("button", { name: "Delete ranking and leave" }).click();
  await p.getByRole("button", { name: "Join leaderboard" }).waitFor();
  assert.equal(joined, false);
  assert.deepEqual(errors, []);
  console.log(
    "Actual Signal Dock to personal scores, browser widths, simulated public rankings and consent controls passed",
  );
} finally {
  await browser.close();
}
