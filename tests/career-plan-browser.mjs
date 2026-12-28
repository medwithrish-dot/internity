import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { careers, findCareer } from "../lib/careerPaths.ts";
import { assignments } from "../lib/planProgram.ts";
import { coaching } from "../lib/planCoaching.ts";

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const baseURL = process.argv[2] ?? "http://127.0.0.1:3210";
  const company = "A&B / Partners";
  const errors = [];
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 1280, height: 880 },
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(15000);
  page.on("pageerror", (err) => errors.push(err.message));
  const btn = (name) => page.getByRole("button", { name, exact: true });
  const fits = async () =>
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      "overflow at " + page.url(),
    );
  await page.goto("/");
  const fields = page.locator('select[name="career"]');
  assert.equal(await fields.locator("option").count(), careers.length);
  await fields.selectOption("consulting");
  await page.locator('input[name="company"]').fill(company);
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 840 });
    await fits();
  }
  for (const activity of ["assessment", "interview"]) {
    const url = new URL(
      await page
        .locator('a[href^="/plan/' + activity + '?"]')
        .getAttribute("href"),
      baseURL,
    );
    assert.equal(url.searchParams.get("company"), company);
    assert.equal(url.searchParams.get("career"), "consulting");
  }
  await btn("Explain my path").click();
  await page.waitForURL("**/plan?**");
  assert.equal(await page.locator("main details[open]").count(), 1);
  assert.equal(
    await page.locator("main h1").innerText(),
    "Management consulting",
  );
  assert.equal(await page.locator("main ul li").count(), 5);
  assert.ok(!(await page.content()).includes(coaching.consulting.debrief));
  await page.getByRole("link", { name: "Change career or company" }).click();
  await fields.waitFor();
  assert.equal(await fields.inputValue(), "consulting");
  assert.equal(
    await page.locator('input[name="company"]').inputValue(),
    company,
  );
  await btn("Get my plan").click();
  await page.waitForURL("**/plan?**");
  assert.equal(await page.locator("main details[open]").count(), 0);
  await page.setViewportSize({ width: 360, height: 780 });
  await fits();
  await page.getByRole("link", { name: /Start assessment/ }).click();
  await page.getByLabel("Untimed", { exact: true }).check();
  await btn("Start assessment").click();
  for (let i = 0; i < 20; i++) {
    await page
      .locator('input[name="q' + i + '"]')
      .first()
      .check();
    if (!i || i === 19) await fits();
    await btn(i === 19 ? "Finish set" : "Next").click();
  }
  await btn("Submit now").click();
  await page.getByText("Your score", { exact: false }).first().waitFor();
  assert.equal(await page.locator("main details").count(), 20);
  await page.getByRole("link", { name: "Practise your interview" }).click();
  await btn("Start interview").waitFor();
  await fits();
  await page.getByRole("link", { name: "Your plan", exact: true }).click();
  await page.getByText("1 of 2 complete", { exact: true }).waitFor();
  const task = assignments(findCareer("consulting"), company, true)[2];
  await page.goto(task.links[0][1]);
  await page.getByRole("link", { name: "Back to your plan" }).waitFor();
  assert.equal(await page.getByLabel(/Company/).inputValue(), company);
  assert.equal(
    await page.getByLabel("Role", { exact: true }).inputValue(),
    "consulting",
  );
  await page
    .getByRole("heading", { name: "Rehearse your interview" })
    .waitFor();
  assert.equal(await page.locator("main ol li strong").count(), 0);
  await page.getByRole("link", { name: "Back to your plan" }).click();
  await page.getByText("1 of 2 complete", { exact: true }).waitFor();
  await fits();
  assert.deepEqual(errors, []);
  console.log(
    "Career choice, guided/quick paths, free entitlement, 20 answers, review, interview handoff, progress and company mock navigation passed",
  );
} finally {
  await browser.close();
}
