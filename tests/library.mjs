import { bank } from "../lib/bank.ts";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
const p = await browser.newPage({
  baseURL: "http://127.0.0.1:3210",
  viewport: { width: 1260, height: 650 },
});
p.setDefaultTimeout(15000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
const button = (name) => p.getByRole("button", { name, exact: true });
const open = async (path) => {
  await p.goto(path);
  await p.locator("main").waitFor();
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    path,
  );
};
try {
  await open("/onboarding");
  assert.ok((await button("Build my plan").boundingBox()).y + 40 <= 650);
  await button("Practice").click();
  await p.getByRole("link", { name: /Question bank/ }).click();
  await p.waitForURL("**/practice/library");
  await p.getByText(bank.length + " matches").waitFor();
  await p.getByLabel("Search exercises").fill("society spends");
  await button("Add").first().click();
  await button("Start my set").click();
  await p.waitForURL("**/session/*");
  await p.locator("input[inputmode=decimal]").fill("1");
  await button("Check answer").click();
  await p.getByRole("status").first().waitFor();
  await button("Finish").click();
  await button("Confirm submission").click();
  await p.waitForURL("**/reports/*");
  await open("/practice/library");
  await button("My mistakes 1").click();
  await p.getByText("1 match", { exact: true }).waitFor();
  await open("/practice");
  await p.getByRole("link", { name: /My mistakes 1/ }).click();
  await p.getByText("1 match", { exact: true }).waitFor();
  await open("/assessments");
  await p.getByLabel(/Focus mock/).check();
  await button("Start assessment").click();
  await p.waitForURL("**/session/*");
  await p
    .getByText(/Focus mock/)
    .first()
    .waitFor();
  await p.setViewportSize({ width: 360, height: 800 });
  for (const url of ["/practice", "/pricing", "/practice/library"])
    await open(url);
  await p.getByLabel("Subject", { exact: true }).selectOption("4");
  await p
    .getByText(bank.filter((q) => q.cat === 4).length + " matches")
    .waitFor();
  await button("Menu").click();
  await p.getByRole("link", { name: "Pricing", exact: true }).click();
  await p.getByText("£7.99", { exact: true }).waitFor();
  await p.context().clearCookies();
  await open("/practice");
  await p.getByLabel("Find a topic or skill").fill("shape matrices");
  await p.locator(".prepTopics a").click();
  await p.getByRole("heading", { name: "Shape matrices" }).waitFor();
  await p.getByRole("link", { name: "Browse questions" }).click();
  await p.getByText("12 matches").waitFor();
  await p.locator("summary").first().click();
  await p
    .getByRole("group", { name: /Three by three grid/ })
    .first()
    .waitFor();
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  await button("Practise").first().click();
  await p.waitForURL("**/session/*");
  await p.locator(".option").first().click();
  await button("Save question").click();
  await button("Save and exit").click();
  await p.locator(".prepResume").click();
  await button("Saved").waitFor();
  await button("Finish").click();
  await button("Confirm submission").click();
  await p.waitForURL("**/reports/*");
  await open("/practice");
  await p.getByRole("link", { name: /Saved questions 1/ }).click();
  await p.getByText("1 match", { exact: true }).waitFor();
  await open("/practice?topic=7");
  await p.getByRole("button", { name: /SQL and data/ }).click();
  await button("1").click();
  await button("Start practice").click();
  await p.waitForURL("**/session/*");
  await p.getByText(/Question 1 \/ 1 · SQL and data/).waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Onboarding, menu, custom set, review, mock, mobile pricing, topic search, diagram, save and resume, single question and skill drill passed.",
  );
} catch (e) {
  console.error(
    p.url(),
    (await p.locator("body").innerText()).slice(0, 780),
    errors,
  );
  throw e;
} finally {
  await browser.close();
}
