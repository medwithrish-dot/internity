import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { cue, londonDay, modeFor } from "../lib/dailyGame.ts";
const base = "http://127.0.0.1:3210";
const b = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
try {
  const pages = await Promise.all(
    [360, 1366].map(async (width) => {
      const context = await b.newContext({ viewport: { width, height: 810 } });
      const page = await context.newPage();
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(base + "/games", { waitUntil: "networkidle" });
      await page
        .getByRole("link", { name: /Daily Challenge/ })
        .first()
        .click();
      await page.getByText("Start 2-minute challenge").waitFor();
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      return page;
    }),
  );
  const [a, c] = pages;
  await Promise.all(
    pages.map(async (p, index) => {
      await p.getByText("Start 2-minute challenge").click();
      await p
        .getByRole("progressbar", { name: "Time remaining", exact: true })
        .waitFor();
      const mode = modeFor(londonDay());
      for (let i = 0; i < 5; i++) {
        const choices = p.locator("main button:enabled");
        await choices.first().waitFor();
        const q = cue(londonDay(), i);
        let choice = mode.limit ? q.answer : mode.id === "safe" ? 0 : i % 2;
        if (mode.limit && i < index + 1) choice = choice === 0 ? 1 : 0;
        if (choice === -1) {
          await p.waitForTimeout(mode.limit + 85);
          continue;
        }
        await p.waitForTimeout(225);
        await p.keyboard.press(choice ? "0" : "1");
        await p.waitForTimeout(90);
      }
      const tab = await p.context().newPage();
      await tab.goto(base + "/games/daily", { waitUntil: "networkidle" });
      assert.equal(await tab.getByText("Start 2-minute challenge").count(), 0);
      await tab.close();
    }),
  );
  console.log("Two games underway. Second attempts blocked.");
  await Promise.all(
    pages.map((p) =>
      p
        .getByText("Daily attempt complete", { exact: true })
        .waitFor({ timeout: 135000 }),
    ),
  );
  for (const p of [a, c]) {
    await p.reload({ waitUntil: "networkidle" });
    await p.getByText(/Your rank/).waitFor();
    assert.equal(await p.getByText("Start 2-minute challenge").count(), 0);
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    const text = await p.locator("main").innerText();
    assert.ok(text.includes("Percentile"));
    console.log(text.slice(0, 340));
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
