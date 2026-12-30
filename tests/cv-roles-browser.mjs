import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { careers } from "../lib/careerPaths.ts";
import { roleAdvice } from "../app/learn/cv/roleAdvice.ts";
import { employers } from "../app/learn/cv/employers.ts";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({
    baseURL: process.argv[2] ?? "http://127.0.0.1:3210",
    reducedMotion: "reduce",
    viewport: { width: 375, height: 830 },
  });
  page.setDefaultTimeout(14000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      m.type() === "error" &&
      /hydrat|unique.*key|invalid html/i.test(m.text())
    )
      errors.push(m.text().slice(0, 220));
  });
  const fit = async () =>
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      page.url(),
    );
  await page.goto("/plan?career=law");
  await page.getByText("Open the free CV workshop").click();
  const section = page.locator("#tailor");
  const selector = section.getByRole("combobox", { name: "Target role" });
  await selector.waitFor();
  assert.equal(await selector.inputValue(), "Commercial law");
  const available = careers.filter((c) => c.group !== "Technology");
  await selector.click();
  assert.equal(await section.getByRole("option").count(), available.length);
  const draft = page.locator("#workshop textarea");
  await draft.fill("Worked on a sample team project");
  for (const c of available) {
    await selector.fill(c.name);
    await section.getByRole("option", { name: c.name, exact: true }).click();
    await section
      .getByText(roleAdvice[c.id].example, { exact: true })
      .waitFor();
    await fit();
  }
  const firm = section.locator("input[list]");
  for (const e of employers) {
    await firm.fill(e.name);
    await section.getByText(e.project, { exact: true }).waitFor();
    assert.equal(
      await section.getByText(e.priority, { exact: true }).getAttribute("href"),
      e.values,
    );
  }
  await selector.fill("Commercial law");
  await selector.press("Enter");
  await firm.fill("Sample & Co");
  await section.getByText(/different employer/).waitFor();
  await section.locator("summary").click();
  assert.ok((await section.locator("details").innerText()).length > 55);
  const url = new URL(
    await section.getByText("View my preparation plan").getAttribute("href"),
    page.url(),
  );
  assert.equal(url.searchParams.get("company"), "Sample & Co");
  assert.equal(url.searchParams.get("career"), "law");
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    await fit();
  }
  await section.getByText("Write my bullet").click();
  assert.equal(await draft.inputValue(), "Worked on a sample team project");
  assert.equal(await page.locator("#workshop select").inputValue(), "Law");
  const response = await page.request.get("/learn/cv/template");
  assert.ok(response.ok() && (await response.text()).startsWith("{\\rtf"));
  assert.deepEqual(errors, []);
  console.log(
    available.length +
      " role examples, " +
      employers.length +
      " firms, starter plan, draft, template and screen widths passed.",
  );
} finally {
  await browser.close();
}
