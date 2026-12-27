// Guests use a clean browser. Optionally supply a Premium test storage state
// as the third CLI argument to exercise the full 100-set library.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { assessmentSet } from "../lib/mockQuestions.ts";
import { planAssessment } from "../lib/planAssessment.ts";
import { findCareer } from "../lib/careerPaths.ts";

const browser = await chromium.launch({ channel: "chrome", headless: true });
const baseURL = process.argv[2] ?? "http://127.0.0.1:3210";
const storageState = process.argv[3];
const errors = [];
try {
  const p = await browser.newPage({
    baseURL,
    storageState,
    viewport: { width: 1260, height: 840 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(30000);
  p.on("pageerror", (e) => errors.push(e.message));
  const main = p.locator("main");
  const button = (name) => main.getByRole("button", { name, exact: true });
  const click = (name) => button(name).click();
  const fits = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    );
  if (!storageState) {
    await p.goto("/mocks?role=banking&set=100&company=Test");
    await p.waitForLoadState("networkidle");
    await main
      .getByRole("heading", { name: "Practise for your role" })
      .waitFor();
    assert.equal(await main.getByText("Start Set 100").count(), 0);
    assert.equal(await main.getByLabel(/Company/).inputValue(), "Test");
    await main.getByLabel("Role", { exact: true }).selectOption("data");
    await main.getByLabel(/Company/).fill("Example & Co");
    await fits();
    await p.setViewportSize({ width: 360, height: 720 });
    await fits();
    await main.getByRole("button", { name: /Start assessment/ }).press("Enter");
    await p.waitForURL("**/plan/assessment?**", { waitUntil: "networkidle" });
    await main
      .getByRole("heading", { name: "20 practice questions" })
      .waitFor();
    const url = new URL(p.url());
    assert.equal(url.pathname, "/plan/assessment");
    assert.equal(url.searchParams.get("career"), "data");
    assert.equal(url.searchParams.get("company"), "Example & Co");
    await main.getByLabel("Untimed").check();
    await main.getByText(/Take as long as you need/).waitFor();
    await click("Start assessment");
    await click("Flag for review");
    await click("Finish set");
    await main.getByText(/1 flagged/).waitFor();
    await click("First unanswered");
    const qs = planAssessment(findCareer("data"), "Example & Co");
    assert.equal(qs.length, 20);
    for (const [i, item] of qs.entries()) {
      assert.equal(await main.locator("legend").innerText(), item.prompt);
      await main.getByRole("radio").nth(item.answer).check();
      await fits();
      if (i + 1 < qs.length) await click("Next");
    }
    await click("Finish set");
    await click("Submit now");
    await main.getByRole("heading", { name: /100\s*\/\s*100/ }).waitFor();
    assert.equal(await main.locator("details").count(), 20);
    await main.locator("summary").first().click();
    assert.ok((await main.innerText()).includes(qs[0].explanation));
    await fits();
    await p.goto("/assessments");
    assert.doesNotMatch(await main.innerText(), /Start Set 01/);
    assert.match(
      await main.innerText(),
      /Build a mock assessment|Practise for your role/,
    );
    assert.deepEqual(errors, []);
    console.log(
      "Free starter, role and company, 20 answers, review, mobile and custom assessment passed.",
    );
  } else {
    await p.goto("/mocks");
    await main.getByRole("heading", { name: "Mock library" }).waitFor();
    await click("Morgan Stanley");
    assert.match(await main.innerText(), /Online assessment, video interview/);
    assert.match(
      await main.getByText("View on Trackr").getAttribute("href"),
      /the-trackr\.com\/programme\//,
    );
    await click("Tech");
    await main.getByLabel("Region").selectOption("US");
    await click("Google");
    assert.match(await main.innerText(), /Stages aren’t listed/);
    await main.getByLabel("Role", { exact: true }).selectOption("data");
    await click("Next");
    await button("Start Set 11").waitFor();
    await click("Previous");
    await main.getByLabel("Jump to").selectOption("100");
    await main.getByLabel("Time limit").selectOption("free");
    await button("Start Set 100").press("Enter");
    await p.setViewportSize({ width: 360, height: 720 });
    await main.getByText("Untimed").waitFor();
    await click("Flag for review");
    await click("Finish set");
    await main.getByText(/1 flagged/).waitFor();
    await click("First unanswered");
    await click("Flagged");
    const qs = assessmentSet("data", 100);
    for (const [i, item] of qs.entries()) {
      assert.equal(await main.locator("legend").innerText(), item.prompt);
      await main.getByRole("radio").nth(item.answer).check();
      await fits();
      if (i !== qs.length - 1) await click("Next");
    }
    await click("Finish set");
    await click("Submit now");
    assert.match(await main.locator("h1").innerText(), /100\s*\/\s*100/);
    assert.equal(await main.locator("details").count(), 12);
    await main.locator("summary").first().click();
    assert.ok((await main.innerText()).includes(qs[0].explanation));
    await fits();
    await click("Back to library");
    await button("Retry Set 100").waitFor();
    await main.getByLabel("Untried only").check();
    assert.equal(await button("Retry Set 100").count(), 0);
    await p.goto("/mocks?role=data&set=100&region=US");
    await button("Retry Set 100").waitFor();
    await fits();
    await p.clock.install();
    await click("Retry Set 100");
    await main.getByRole("timer").waitFor();
    await p.clock.fastForward(721000);
    await main.getByText(/Time’s up/).waitFor();
    assert.match(await main.innerText(), /12 unanswered/);
    await click("Try again");
    await click("Exit");
    await click("Leave set");
    await click("Finance");
    await main.getByText("0 of 100 complete").waitFor();
    await fits();
    assert.deepEqual(errors, []);
    console.log(
      "Finance, tech, programme sources, 100th set, flags, keyboard, mobile, scoring, filters, persistence and timeout passed.",
    );
  }
} finally {
  await browser.close();
}
