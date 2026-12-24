// Run with the Internity preview at http://127.0.0.1:3210.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "chrome", headless: true });
const baseURL = "http://127.0.0.1:3210";
const errors = [];
const click = (target) => target.evaluate((el) => el.click());
const button = (page, name) => page.getByRole("button", { name, exact: true });

async function fits(page) {
  const overflow = await page.evaluate(() => {
    const controls = [
      ...document.querySelectorAll(
        "main button,main input,main summary,main [role=timer]",
      ),
    ];
    return controls
      .filter((el) => {
        const box = el.getBoundingClientRect();
        return (
          box.width &&
          (box.left < -1 ||
            box.right > innerWidth + 1 ||
            el.scrollWidth > el.clientWidth + 2)
        );
      })
      .map((el) => el.textContent);
  });
  assert.deepEqual(overflow, [], page.url());
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
}

async function reasoning(page) {
  const drill = page.viewportSize().width === 360 ? "verbal" : "abstract";
  await page.goto("/games/reasoning?drill=" + drill, {
    waitUntil: "domcontentloaded",
  });
  const panel = page.locator(".rs-panel:not([hidden])");
  const tabs = page.locator(".rs-tabs button");
  const budget = [
    [40, 25],
    [30, 45],
    [36, 45],
    [32, 48],
    [56, 30],
  ];
  const tiles = [2, 0, 3, 1, 2];
  const evidence = [
    ["1", 1],
    ["c", 0],
    ["0", 2],
    ["1", 1],
    ["c", 0],
  ];
  await panel.locator(drill === "verbal" ? ".rs-lines" : ".rs-grid").waitFor();
  for (let n = 0; n < 5 && !(await panel.locator(".rs-budget").count()); n++) {
    await tabs.first().click();
    await panel
      .locator(".rs-budget")
      .waitFor({ timeout: 1200 })
      .catch(() => {});
  }
  for (let game = 0; game < 3; game++) {
    await click(tabs.nth(game));
    const check = button(panel, "Check answer");
    for (let round = 0; round < 5; round++) {
      assert.equal(
        await panel.locator(".rs-status span").textContent(),
        "Round " + (round + 1) + " of 5",
      );
      assert.ok(await check.isDisabled());
      if (game === 0) {
        for (const [i, percent] of budget[round].entries()) {
          await panel.locator("input").nth(i).fill(String(percent));
        }
        const parts = (
          await panel.locator(".rs-readout b").allTextContents()
        ).map(parseFloat);
        assert.deepEqual(parts, [
          ...budget[round],
          100 - budget[round][0] - budget[round][1],
        ]);
      } else if (game === 1) {
        assert.equal(await panel.locator(".rs-grid svg").count(), 8);
        const option = panel.locator(".rs-tiles button").nth(tiles[round]);
        await click(option);
        assert.equal(
          await panel.locator(".rs-hole svg").getAttribute("aria-label"),
          await option.locator("svg").getAttribute("aria-label"),
        );
      } else {
        const [key, line] = evidence[round];
        await page.keyboard.press(key);
        assert.ok(await check.isDisabled());
        await click(panel.locator(".rs-lines button").nth(line));
      }
      await fits(page);
      await click(check);
      assert.match(await panel.getByRole("status").innerText(), /^20\/20/);
      await click(button(panel, round === 4 ? "See score" : "Next round"));
    }
    assert.equal(await panel.locator("h2").textContent(), "100 / 100");
    await click(button(panel, "Replay game"));
    assert.equal(
      await panel.locator(".rs-status strong").textContent(),
      "0 / 100",
    );
  }
  await click(tabs.nth(0));
  await panel.locator("input").first().fill("40");
  await click(button(panel, "Check answer"));
  assert.match(await panel.getByRole("status").innerText(), /^10\/20/);
  console.log(
    page.viewportSize().width,
    "px: Budget split, Missing tile and Evidence desk passed",
  );
}

// Solve each prompt from the visible information, without reading game state.
async function solve(board, mode, i) {
  if (mode === 1) {
    const [a, b, c, , e, f] = (
      await board.locator("span").allTextContents()
    ).map(Number);
    return [
      f + b - a,
      f * (b / a),
      2 * f - e + c - 2 * b + a,
      f + c - b,
      e + f,
      2 * f + b - 2 * a,
      e + c - a,
      2 * f - e + c - 2 * b + a,
      f + c - b,
      e + f + c - a - b,
      2 * f + b - 2 * a,
      f + c - b,
    ][i];
  }
  const [a, b, c, d, quote] = (await board.innerText())
    .match(/\d+(?:\.\d+)?/g)
    .map(Number);
  if (mode === 2) return a * b + c * d > quote * 100 ? "1" : "0";
  return Number(
    [
      a + b - c,
      a * b,
      a / b,
      (a * b) / 100,
      (a * c) / b,
      a * b,
      a / b + c / d,
      (a * (100 - b)) / 100,
      a / b,
      a * b,
      (a / b + c) ** 2,
      (a * (100 + b) * (100 - c)) / 10000,
    ][i].toFixed(3),
  );
}

async function markets(page) {
  const epoch = Date.UTC(2026, 0, 1);
  await page.clock.install({ time: epoch });
  await page.goto("/games/markets", { waitUntil: "domcontentloaded" });
  const titles = ["Mental maths", "Number sequences", "Market judgement"];
  const start = (i) => button(page, "Start " + titles[i]);
  const study = page.locator("main section");
  const board = study.locator('[aria-live="polite"]');
  const report = study.getByRole("status");
  await fits(page);
  // The server-rendered start button can appear before hydration finishes.
  for (let n = 0; n < 5 && !(await board.count()); n++) {
    await start(0).click();
    await board.waitFor({ timeout: 1200 }).catch(() => {});
  }
  assert.ok(await board.isVisible(), await page.locator("main").innerText());
  await page.clock.pauseAt(epoch + 3600000);
  // Discard this initial run after the fake clock advances.
  await click(button(page, "Exit drill"));
  for (let mode = 0; mode < 3; mode++) {
    await click(start(mode));
    const deadline = [10000, 15000, 6000][mode];
    for (let i = 0; i < 12; i++) {
      assert.ok(await board.isVisible());
      const expected = await solve(board, mode, i);
      await fits(page);
      if (!i) {
        await page.keyboard.press("Escape");
        await page.clock.fastForward(deadline + 100);
        assert.equal(await board.count(), 0);
        await click(button(page, "Resume"));
        if (mode !== 2) {
          await page.getByLabel("Your answer").fill("oops");
          await page.keyboard.press("Enter");
          assert.ok(await study.getByRole("alert").isVisible());
        } else {
          await page.keyboard.press("2");
          assert.equal(await report.count(), 0);
        }
      }
      await page.clock.fastForward(deadline / 4);
      if (mode === 2) {
        if (i % 2)
          await click(study.locator(".btn").nth(expected === "1" ? 0 : 1));
        else await page.keyboard.press(expected);
      } else {
        await page
          .getByLabel("Your answer")
          .fill(String(expected).replace(".", ","));
        await page.keyboard.press("Enter");
      }
      assert.match(await report.innerText(), /^Correct\s*· 90\/100/);
      await fits(page);
      await click(button(page, i === 11 ? "See results" : "Next question"));
    }
    assert.match(await study.innerText(), /12 of 12 correct/);
    assert.equal(await study.locator("details").count(), 12);
    await click(study.locator("summary").first());
    assert.match(
      await study.locator("details[open]").textContent(),
      /You answered/,
    );
    await fits(page);
    await click(button(page, "New set"));
    await page.clock.fastForward(deadline + 100);
    assert.match(await report.innerText(), /^Time up\s*· 0\/100/);
    await click(button(page, "Exit drill"));
    console.log(page.viewportSize().width, "px:", titles[mode], "passed");
  }
}

try {
  for (const width of [360, 1280]) {
    const page = await browser.newPage({
      baseURL,
      viewport: { width, height: 740 },
    });
    page.setDefaultTimeout(10000);
    page.setDefaultNavigationTimeout(45000);
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("**/*", (route) =>
      new URL(route.request().url()).origin === baseURL
        ? route.continue()
        : route.abort(),
    );
    try {
      await reasoning(page);
      await markets(page);
    } finally {
      await page.close();
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
