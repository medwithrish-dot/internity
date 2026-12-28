import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await browser.newPage({
    baseURL: process.argv[2] ?? "http://127.0.0.1:3210",
    viewport: { width: 340, height: 780 },
  });
  p.setDefaultTimeout(17000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const main = p.locator("main");
  const fit = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      p.url(),
    );
  for (const [sector, firm, tag, route, id] of [
    ["law", "Ashurst", "Watson Glaser", "0", "banking-law"],
    ["engineering", "Babcock", "Naval", "4", "nuclear"],
  ]) {
    await p.goto("/learn/sectors/" + sector + "/employers");
    await main
      .getByText(/12|matches/)
      .first()
      .waitFor();
    await fit();
    await main.getByLabel("Employer or subject").fill(firm);
    await main.getByLabel("Programme", { exact: true }).selectOption(route);
    await main.getByLabel("Listing details").selectOption(tag);
    await main.getByRole("button", { name: "Search", exact: true }).click();
    await main.getByText("1 match", { exact: true }).waitFor();
    await main.locator("summary").click();
    await main.getByLabel("Practice focus").selectOption(id);
    await fit();
    await main.getByRole("link", { name: "Build a plan" }).click();
    await main.getByText(firm + " programme listings").waitFor();
    assert.equal(new URL(p.url()).searchParams.get("career"), id);
    await fit();
    console.log(firm + " search, filter, route, plan and layout passed");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
