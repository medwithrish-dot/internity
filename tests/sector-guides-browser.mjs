import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { directory } from "../app/learn/sectors/directory.ts";
import { courses } from "../app/learn/sectors/course.ts";

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const errors = [];
  const baseURL = process.argv[2] ?? "http://127.0.0.1:3210";
  const page = await browser.newPage({
    baseURL,
    reducedMotion: "reduce",
    viewport: { width: 360, height: 780 },
  });
  page.setDefaultTimeout(30000);
  page.on("pageerror", (e) => errors.push(e.message));
  const main = page.locator("main");
  const fit = async () =>
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      "overflow at " + page.url() + " width " + page.viewportSize().width,
    );
  const press = async (name) =>
    main.getByRole("button", { name, exact: true }).click();
  await page.goto("/learn/sectors");
  await fit();
  for (const sector of ["law", "engineering"]) {
    const firm = sector === "law" ? "A&O Shearman" : "AtkinsRéalis";
    const expected = directory[sector].find((x) => x.name === firm);
    const q = courses[sector].exercises;
    await page.goto("/learn/sectors/" + sector);
    await main
      .getByRole("heading", { name: courses[sector].title + " applications" })
      .waitFor();
    await press("Show all results");
    const profiles = main.locator("#directory details");
    assert.equal(await profiles.count(), directory[sector].length);
    await main.getByLabel("Search employers and stages").fill(firm);
    await main
      .getByRole("combobox", { name: "Route", exact: true })
      .selectOption(expected.routes[0]);
    assert.equal(await profiles.count(), 1);
    await profiles.locator("summary").click();
    await profiles.getByText(expected.task).waitFor();
    const plan = new URL(
      await profiles
        .getByRole("link", { name: "Build a plan" })
        .getAttribute("href"),
      baseURL,
    );
    assert.equal(plan.searchParams.get("company"), firm);
    assert.equal(plan.searchParams.get("career"), expected.career);
    const focus = profiles.getByLabel("Practice focus");
    const specialism = sector === "law" ? "disputes" : "electrical";
    await focus.selectOption(specialism);
    for (const item of [
      "Build a plan",
      "20 questions",
      "Video question",
      "CV advice",
    ]) {
      const href = new URL(
        await profiles.getByRole("link", { name: item }).getAttribute("href"),
        baseURL,
      );
      assert.equal(href.searchParams.get("company"), firm);
      assert.equal(href.searchParams.get("career"), specialism);
    }
    for (const width of [320, 360, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 810 });
      await fit();
    }
    await main.getByLabel("Search employers and stages").fill("zzzzzzzz");
    await main.getByText(/No matches yet/).waitFor();
    await press("Clear filters");
    assert.equal(await profiles.count(), 6);
    await page.setViewportSize({ width: 360, height: 780 });
    await main.getByRole("link", { name: "Practice", exact: true }).click();
    for (const [i, [, prompt, options, answer, reason]] of q.entries()) {
      await main.getByText(prompt, { exact: true }).waitFor();
      await press(options[i === 0 ? (answer + 1) % options.length : answer]);
      await main.getByText(reason, { exact: true }).waitFor();
      await fit();
      if (i < q.length - 1) await press("Next question");
    }
    await main
      .getByText(q.length - 1 + " of " + q.length + " correct", { exact: true })
      .waitFor();
    await press("Try again");
    await main.getByText(q[0][1], { exact: true }).waitFor();
    await main
      .getByText("Compare your answer", { exact: true })
      .first()
      .click();
    await main
      .getByText(courses[sector].caseStudy[3], { exact: true })
      .waitFor();
    await fit();
    assert.equal(
      await main
        .getByRole("link", { name: "Try a timed mock" })
        .getAttribute("href"),
      "/mocks?role=" + sector,
    );
    console.log(
      sector,
      "directory, plan links, question feedback, reset and case review passed",
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
