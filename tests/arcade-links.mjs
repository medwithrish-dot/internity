// Read-only navigation check. Pass the public origin as the first argument after deployment.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const baseURL = process.argv[2] ?? "http://127.0.0.1:3210";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
try {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 360, height: 760 },
  });
  page.setDefaultTimeout(25000);
  page.on("pageerror", (error) => errors.push(error.message));
  const open = async (href) => {
    const response = await page.goto(href, { waitUntil: "domcontentloaded" });
    assert.equal(response.status(), 200, href);
    const title = page.locator("main h1").first();
    await title.waitFor();
    const name = await title.innerText();
    assert.doesNotMatch(name, /load this page|not found|error/i, href);
    return name;
  };
  await open("/games");
  const links = page.locator(".route-hub a");
  assert.equal(await page.locator(".gameCard").count(), 19);
  assert.equal(await page.locator(".circuitTag").count(), 10);
  await page.locator(".route-hub summary").click();
  assert.equal(await page.locator(".route-more section").count(), 8);
  const urls = await links.evaluateAll((items) =>
    items.map((item) => item.getAttribute("href")),
  );
  assert.equal(urls.length, 39);
  await open("/games/markets/trader");
  const activities = await page
    .locator('main a[href*="?"]')
    .evaluateAll((items) => items.map((a) => a.getAttribute("href")));
  assert.equal(activities.length, 16);
  urls.push(...activities);
  const targets = [...new Set(urls)];
  for (const href of targets) {
    const name = await open(href);
    const url = new URL(href, baseURL);
    const game = url.searchParams.get("game");
    if (game) assert.equal(name, game);
    const drill = url.searchParams.get("drill");
    if (url.pathname === "/games/reasoning") {
      const tab = page.locator(".rs-tabs [aria-pressed=true] small");
      assert.equal(
        (await tab.textContent()).toLowerCase(),
        drill || "numerical",
      );
    }
    if (url.pathname === "/games/banking") {
      const active = page.locator("main nav [aria-current=page]");
      assert.equal(
        await active.getAttribute("href"),
        "/games/banking?drill=" + (drill ?? "interview"),
      );
    }
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      href + " must fit",
    );
  }
  console.log(
    urls.length +
      " lab and provider links reached " +
      targets.length +
      " working destinations",
  );
  // Synthetic marks in this new, isolated browser context only.
  const scores = {
    signal: 98,
    filter: 100,
    switch: 70,
    trail: 0,
    positions: 91,
    rotation: 84,
    forecast: 77,
    balloon: 58,
    poker: 62,
    safe: 55,
  };
  await page.evaluate((data) => {
    const items = Object.entries(data).map(([id, score]) => [id, { score }]);
    localStorage.setItem(
      "internity.practice.v1",
      JSON.stringify(Object.fromEntries(items)),
    );
  }, scores);
  await open("/games?game=Profile");
  await page.locator(".spider").waitFor();
  const ranks = page.locator(".profile-rows button strong");
  assert.deepEqual((await ranks.allTextContents()).slice(0, 4), [
    "99/100",
    "100/100",
    "58/100",
    "0/100",
  ]);
  assert.equal(await page.locator(".spider circle").count(), 10);
  assert.equal(await page.locator(".ranks .medal").count(), 3);
  await page.getByRole("button", { name: "Points", exact: true }).click();
  assert.deepEqual(
    await ranks.allTextContents(),
    Object.values(scores).map((n) => n + "/100"),
  );
  for (const width of [320, 360, 1280]) {
    await page.setViewportSize({ width, height: 820 });
    assert.ok(
      await page.evaluate(() => {
        const svg = document.querySelector(".spider").getBoundingClientRect();
        return (
          document.documentElement.scrollWidth <= innerWidth + 1 &&
          [...document.querySelectorAll(".spider text")].every((t) => {
            const box = t.getBoundingClientRect();
            return (
              box.left >= svg.left &&
              box.right <= svg.right &&
              box.top >= svg.top &&
              box.bottom <= svg.bottom
            );
          })
        );
      }),
      "Spider labels fit at " + width,
    );
  }
  console.log("Profile ranks, points, top three and chart labels passed");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
