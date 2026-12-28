import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://127.0.0.1:3210";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(18000);
  for (const width of [1400, 360]) {
    await p.setViewportSize({ width, height: 850 });
    await p.goto(base + "/?career=law", { waitUntil: "networkidle" });
    const input = p.locator("input[name=company]");
    await input.fill("magic circle");
    await p.getByRole("option", { name: "Linklaters", exact: true }).waitFor();
    assert.equal(await p.locator("[role=option]").count(), 5);
    await input.fill("US firms");
    assert.ok((await p.locator("[role=option]").count()) >= 25);
    await input.fill("slaughter and may");
    await p.getByRole("option", { name: "Slaughter and May" }).click();
    assert.equal(await input.inputValue(), "Slaughter and May");
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.getByRole("button", { name: "Get my plan" }).click();
    await p.getByText("Slaughter and May recruitment process").click();
    await p.getByText(/Look at spring open days/).waitFor();
    await p.getByText("Slaughter and May programme listings").click();
    await p
      .getByText(/First-year schemes/)
      .first()
      .waitFor();
    console.log("Firm search passed at", width);
  }
} finally {
  await browser.close();
}
