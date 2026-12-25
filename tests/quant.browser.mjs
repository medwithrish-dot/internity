import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { modes } from "../app/games/markets/quant/engine.ts";
const browser = await chromium.launch({ headless: true, channel: "chrome" });
const errors = [];
try {
  for (const key of Object.keys(modes)) {
    const p = await browser.newPage({
      viewport: { width: 360, height: 740 },
      hasTouch: true,
      baseURL: "http://127.0.0.1:3210",
    });
    p.setDefaultTimeout(8000);
    p.on("pageerror", (e) => errors.push(e.message));
    const btn = (name) => p.getByRole("button", { name, exact: true });
    const fit = async () =>
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
      );
    await p.clock.install();
    await p.goto("/games/markets/quant?drill=" + key);
    assert.equal(
      await p.locator("main h1").first().textContent(),
      modes[key].name,
    );
    await btn("Start practice").tap();
    await p.getByText("Untimed", { exact: true }).waitFor();
    await fit();
    for (let i = 0; i < 5; i++) {
      if (key === "likelihood") {
        await btn("Event A").tap();
        await p.keyboard.press("2");
        await p.keyboard.press("3");
        await btn("Confirm").tap();
      } else await p.keyboard.press("1");
      await p.locator("main [role=status]").waitFor();
      await btn(i === 4 ? "See results" : "Next question").click();
    }
    await btn("Choose drill").waitFor();
    assert.equal(await p.locator("main details").count(), 5);
    await fit();
    await btn("Choose drill").click();
    await p.setViewportSize({ width: 1200, height: 755 });
    await btn("Start timed run").click();
    await p.locator("main [role=timer]").waitFor();
    await btn("Skip").click();
    await p
      .getByText("Question 2 / " + modes[key].count, { exact: true })
      .waitFor();
    await p.clock.fastForward(modes[key].seconds * 1000 + 500);
    if (modes[key].perItem) {
      await p
        .getByText("Question 3 / " + modes[key].count, { exact: true })
        .waitFor();
      await p.clock.fastForward(modes[key].seconds * 1000 * modes[key].count);
    }
    await btn("Retry misses untimed").waitFor();
    assert.equal(await p.locator("main details").count(), modes[key].count);
    await btn("Retry misses untimed").click();
    await p.getByText("Untimed", { exact: true }).waitFor();
    await fit();
    console.log(key, "practice, timed, expiry, review, retry");
    await p.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
