import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { careers } from "../lib/careerPaths.ts";
import { desks } from "../app/learn/finance/desks.ts";
import { profiles } from "../app/learn/roles/profiles.ts";

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const errors = [];
  const page = await browser.newPage({
    baseURL: process.argv[2] ?? "http://127.0.0.1:3210",
    viewport: { width: 320, height: 780 },
    reducedMotion: "reduce",
  });
  page.on("pageerror", (e) => errors.push(e.message));
  const main = page.locator("main");
  const fit = async () =>
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      "overflow at " + page.url(),
    );
  await page.goto("/learn/roles?career=law&compare=civil");
  const selectors = main.getByRole("combobox");
  assert.equal(await selectors.first().inputValue(), "law");
  assert.equal(await selectors.last().inputValue(), "civil");
  await fit();
  await main.getByRole("button", { name: "Swap roles" }).click();
  assert.equal(await selectors.first().inputValue(), "civil");
  assert.equal(new URL(page.url()).searchParams.get("career"), "civil");
  for (const role of careers) {
    if (role.id === "law") continue;
    await selectors.first().selectOption(role.id);
    await main.getByText(profiles[role.id].purpose, { exact: true }).waitFor();
    await main.getByText("See the working", { exact: true }).first().click();
    await main.getByText(profiles[role.id].solution, { exact: true }).waitFor();
    assert.equal(
      await main
        .getByRole("link", { name: "Build a plan" })
        .first()
        .getAttribute("href"),
      "/plan?career=" + role.id,
    );
    await fit();
  }
  for (const width of [360, 690, 768, 1280]) {
    await page.setViewportSize({ width, height: 840 });
    await fit();
  }
  await page.reload();
  assert.equal(await selectors.first().inputValue(), careers.at(-1).id);
  await page.goto("/learn/finance#compare");
  await page.setViewportSize({ width: 320, height: 780 });
  const first = main.getByRole("combobox").first();
  const second = main.getByRole("combobox").last();
  await second.selectOption("17");
  for (const [i, desk] of desks.entries()) {
    if (i === 17) await second.selectOption("0");
    await first.selectOption(String(i));
    await main.getByText(desk.maths, { exact: true }).waitFor();
    await main
      .getByText("Check your approach", { exact: true })
      .first()
      .click();
    await main.getByText(desk.walkthrough, { exact: true }).waitFor();
    await fit();
  }
  assert.deepEqual(errors, []);
  console.log(
    "All role selections, previews, solutions, swap, refresh and mobile layout passed",
  );
} finally {
  await browser.close();
}
