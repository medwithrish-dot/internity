import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://127.0.0.1:3210";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(15000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  for (const width of [1366, 360]) {
    await p.setViewportSize({ width, height: 850 });
    const query = "?career=law&company=CMS";
    await p.goto(base + "/plan" + query);
    await p.getByRole("link", { name: "Open law workshop" }).click();
    await p.waitForURL("**/plan/law**");
    const task = p.locator("#law-task"),
      answer = p.locator("#law-text");
    await p.waitForSelector("#law-text:enabled");
    assert.equal(await task.locator("option").count(), 14);
    assert.equal(new URL(p.url()).searchParams.get("company"), "CMS");
    await task.selectOption("why-firm");
    await p.getByText(/What makes CMS/).waitFor();
    await task.selectOption("service");
    await p.getByRole("button", { name: "Start 20 min timer" }).click();
    await p.getByRole("timer").waitFor();
    await answer.fill("test ".repeat(302));
    await p.getByText(/Cut 2/).waitFor();
    await answer.fill("Pilot status updates for twenty files.");
    await p.getByRole("button", { name: "Review my draft" }).click();
    await p.getByRole("checkbox").first().check();
    await p.locator("#defence").fill("We can measure lost time.");
    await p.reload();
    await p.waitForSelector("#law-text:enabled");
    await task.selectOption("service");
    assert.equal(
      await p.locator("#defence").inputValue(),
      "We can measure lost time.",
    );
    assert.ok(await p.getByRole("checkbox").first().isChecked());
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.goto(base + "/plan/law" + query + "&task=board");
    await p.waitForSelector("#law-text:enabled");
    assert.equal(await task.inputValue(), "programme-0-0");
    assert.ok(!(await p.content()).includes("Pine proposal"));
    await p.evaluate(() => sessionStorage.clear());
    console.log("Law plan, workshop and free access passed", width);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
