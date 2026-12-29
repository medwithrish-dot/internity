import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({
    baseURL: process.argv[2] || "http://127.0.0.1:3210",
    viewport: { width: 360, height: 800 },
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(20000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const main = page.locator("main");
  async function visit(path, expected) {
    await page.goto(path);
    await main.getByText(expected).first().waitFor();
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      path,
    );
    console.log(path + " passed");
  }
  await visit("/learn/sectors/law", /55 employers/);
  await main.getByRole("button", { name: "Magic Circle", exact: true }).click();
  await main.getByText("5 of 55 employers", { exact: true }).waitFor();
  await main.getByRole("button", { name: "US firms in London" }).click();
  await main.getByText("24 of 55 employers", { exact: true }).waitFor();
  await visit(
    "/plan?career=nuclear&company=Sellafield+Ltd&guide=1",
    /Sellafield Ltd recruitment process/,
  );
  assert.ok(
    await main.locator('a[href="/interviews/studio?q=path-nuclear-0"]').count(),
  );
  await visit(
    "/plan/assessment?career=mechanical",
    /4 Easy → 10 Medium → 4 Hard → 2 Very hard/,
  );
  await main.getByLabel("Untimed", { exact: true }).check();
  await main.getByRole("button", { name: "Start assessment" }).click();
  await main.getByText(/Warm-up. Questions get harder/).waitFor();
  await visit("/learn/courses?course=banking-law", /Banking & finance law/);
  await visit("/interviews/paths", /^Engineering$/);
  await visit("/interviews/studio?pack=engineering", /Set up a mock interview/);
  await visit("/practice/drills?role=law", /5,000/);
  assert.ok(
    await main
      .getByRole("link", { name: "Choose your free assessment" })
      .count(),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
