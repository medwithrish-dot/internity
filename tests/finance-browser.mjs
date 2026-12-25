import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { accounts, markets } from "../app/mocks/finance/cases.ts";
import { reasoning } from "../app/mocks/finance/reasoning.ts";
import { critical } from "../app/mocks/finance/critical.ts";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
try {
  const p = await browser.newPage({
    baseURL: process.argv[2] ?? "http://127.0.0.1:3210",
    viewport: { width: 360, height: 780 },
    reducedMotion: "reduce",
  });
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(15000);
  const main = p.locator("main");
  const click = (name) =>
    main.getByRole("button", { name, exact: true }).click();
  await p.goto("/mocks/finance");
  const fit = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    );
  for (const paper of [accounts, markets, reasoning, critical]) {
    await fit();
    await click("Untimed");
    await main.getByText(paper.title, { exact: true }).click();
    for (let i = 0; i < paper.items.length; i++) {
      const q = paper.items[i];
      await main.getByText(q.prompt, { exact: true }).waitFor();
      await fit();
      await main
        .getByRole("radio")
        .nth(i === 0 ? (q.answer + 1) % q.choices.length : q.answer)
        .check();
      if (i < paper.items.length - 1) await click("Next");
    }
    await click("Finish set");
    await click("Submit now");
    await main
      .getByText(
        new RegExp(
          Math.round((100 * (paper.items.length - 1)) / paper.items.length) +
            "\\s*/ 100",
        ),
      )
      .first()
      .waitFor();
    await main.locator("summary").first().click();
    await main.getByText(paper.items[0].explanation, { exact: true }).waitFor();
    await click("Retry missed (1)");
    await main.getByRole("radio").nth(paper.items[0].answer).check();
    await click("Finish set");
    await click("Submit now");
    await main
      .getByText(/100\s*\/ 100/)
      .first()
      .waitFor();
    await click("All finance papers");
    console.log(paper.title, "review and retries passed");
  }
  await main.getByText("Workplace judgement", { exact: true }).click();
  await click("Move action 2 up");
  await fit();
  await click("Compare ranking");
  assert.equal(await main.getByText(/Suggested position/).count(), 5);
  await click("Next scenario");
  await click("Compare ranking");
  await click("Work preferences");
  const sliders = main.getByRole("slider");
  assert.equal(await sliders.count(), 6);
  await sliders.first().press("End");
  await click("Review preferences");
  await main.getByText(/Strong preference/).waitFor();
  await fit();
  await click("Back to finance papers");
  console.log("Ranking and preference review passed");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
