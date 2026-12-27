import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await b.newPage({
    baseURL: process.argv[2] ?? "http://127.0.0.1:3210",
    viewport: { width: 360, height: 810 },
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") console.log("error", m.text().slice(-200));
  });
  p.setDefaultTimeout(10000);
  const fit = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Layout " + p.url(),
    );
  await p.goto("/coding/python");
  await p.getByText("What gets printed?").waitFor();
  await fit();
  await p.getByRole("button", { name: "11", exact: true }).click();
  await p.getByText("Correct", { exact: true }).waitFor();
  await p.getByText("Write code", { exact: true }).click();
  const editor = p.locator(".cm-content");
  await editor.waitFor();
  await fit();
  await editor.focus();
  await p.keyboard.press("Control+a");
  await p.keyboard.insertText(
    "def solve(budget, people):\n    return budget // people",
  );
  await p.locator("[data-run]").click();
  await p
    .getByText("All tests passed")
    .waitFor()
    .catch(async (e) => {
      console.log((await p.locator(".testPanel").innerText()).slice(-410));
      throw e;
    });
  await fit();
  console.log("Python passed, URL", p.url());
  await p.goto("/coding/python");
  await p.getByText(/1 of \d+ solved/).waitFor();
  await p.setViewportSize({ width: 1280, height: 850 });
  await p.goto("/coding/python/first-quote");
  await editor.waitFor();
  await fit();
  await editor.focus();
  await p.keyboard.press("Control+a");
  await p.keyboard.insertText(
    "def solve(times, order):\n    while True:\n        pass",
  );
  await p.locator("[data-run]").click();
  await p.getByRole("button", { name: "Stop run" }).click();
  await p.getByText("Try in JavaScript").click();
  await p.locator('[aria-label="JavaScript solution"]').waitFor();
  console.log("JavaScript fallback", p.url());
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
