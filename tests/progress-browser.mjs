import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
try {
  const page = await browser.newPage({
    baseURL: "http://127.0.0.1:3210",
    viewport: { width: 320, height: 720 },
  });
  page.setDefaultTimeout(10000);
  page.on("pageerror", (e) => errors.push(e.message));
  const click = (selector) =>
    page.locator(selector).evaluate((el) => el.click());
  const fits = async () =>
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    );
  const epoch = Date.UTC(2026, 2, 5, 9);
  await page.clock.install({ time: epoch });
  await page.goto("/games?game=Pin%20Point");
  await page.locator(".launch").waitFor();
  await page.clock.pauseAt(epoch + 3600000);
  await click(".launch");
  await click(".lr-stop");
  await page.clock.fastForward(1010);
  await click(".lr-finish");
  assert.match(await page.locator(".run-records").innerText(), /First run/);
  await click("[data-replay]");
  const distance = await page.locator(".lr-dial").evaluate((el) => {
    const angle = (selector) =>
      Number(
        el
          .querySelector(selector)
          .getAttribute("transform")
          .match(/rotate\(([^ ]+)/)[1],
      );
    return angle("g[transform]:not(.lr-hand)") - angle(".lr-hand");
  });
  await page.clock.fastForward(Math.round((distance * 2200) / 360));
  await click(".lr-stop");
  await page.clock.fastForward(1010);
  await click(".lr-finish");
  const records = await page.locator(".run-records").textContent();
  assert.match(records, /New personal best · 8\/100/);
  assert.match(records, /\+8 vs previous 0/);
  assert.match(records, /1-day streak/);
  await fits();
  await page.clock.resume();
  await page.goto("/games");
  await page.locator(".shelf-progress").waitFor();
  assert.match(await page.locator(".shelf-meter b").textContent(), /1 of 10/);
  assert.equal(await page.locator(".shelf-meter .played").count(), 1);
  assert.match(
    await page.locator(".gameCard .game-personal").textContent(),
    /Last 8.*Best 8.*Goal 18/,
  );
  for (const width of [320, 360, 768, 1280]) {
    await page.setViewportSize({ width, height: 760 });
    await fits();
  }
  await page.locator(".shelf-retry").click();
  await page.locator(".launch").waitFor();
  assert.match(
    await page.locator(".briefing .game-personal").textContent(),
    /Last 8.*Best 8.*Goal 18/,
  );
  await page.locator(".leave").click();
  await page.locator(".shelf-progress").waitFor();
  await page.getByRole("button", { name: "Continue circuit" }).click();
  await page.locator(".launch").waitFor();
  assert.equal(await page.locator("main h1").textContent(), "Signal Dock");
  assert.deepEqual(errors, []);
  console.log("Circuit results, replay, shelf, saved goals and resume passed.");
} finally {
  await browser.close();
}
