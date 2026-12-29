import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { courses } from "../app/learn/courses/lessons.ts";

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({
    baseURL: process.argv[2] ?? "http://127.0.0.1:3210",
    viewport: { width: 320, height: 800 },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const main = page.locator("main");
  const fits = async () =>
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth + 1,
      ),
      page.url(),
    );
  await page.goto("/learn/courses?course=javascript");
  await page.waitForURL("**/learn/courses?course=python");
  await main.getByRole("button", { name: "Next lesson", exact: true }).click();
  await main.getByRole("heading", { name: "Choose a branch" }).waitFor();
  await main.getByRole("link", { name: "All crash courses" }).click();
  await main.getByText(new RegExp(courses.length + " free courses")).waitFor();
  const search = main.getByRole("searchbox");
  await search.fill("Choose a branch");
  await fits();
  await main.getByText("Open lesson · Choose a branch").click();
  await main.getByRole("heading", { name: "Choose a branch" }).waitFor();
  for (const c of courses) {
    await page.goto("/learn/courses?course=" + c.id);
    await main.getByRole("heading", { name: c.title, exact: true }).waitFor();
    await main.getByText(/Free course ·/).waitFor();
    const jump = main.locator("aside button");
    assert.equal(await jump.count(), c.steps.length);
    await jump.last().click();
    await main.getByText(c.steps.at(-1).question, { exact: true }).waitFor();
    await jump.first().click();
    for (const [i, step] of c.steps.entries()) {
      await main.getByText(step.question, { exact: true }).waitFor();
      if (step.trace) {
        await main
          .getByText("Show the output and trace", { exact: true })
          .click();
        assert.equal(
          await main.locator("figure details pre").textContent(),
          step.trace.output,
        );
        assert.equal(
          await main.locator("figure > pre").textContent(),
          step.worked,
        );
      }
      const choices = main.locator("fieldset button");
      await choices.nth((step.answer + 1) % step.options.length).click();
      await main.getByText("Take another look", { exact: true }).waitFor();
      await choices.nth(step.answer).click();
      await main.getByText("Correct", { exact: true }).waitFor();
      await fits();
      if (i + 1 < c.steps.length)
        await main
          .getByRole("button", { name: "Next lesson", exact: true })
          .click();
    }
    await main.getByText("Course complete", { exact: true }).waitFor();
    assert.equal(
      await main
        .getByRole("link", { name: c.practice[0] })
        .getAttribute("href"),
      c.practice[1],
    );
  }
  await page.goto("/learn/courses");
  const count = courses.reduce((sum, c) => sum + c.steps.length, 0);
  await main.getByText(count + " / " + count, { exact: true }).waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Course redirect, free navigation, traces, retries, all checks and browser progress passed",
  );
} finally {
  await browser.close();
}
