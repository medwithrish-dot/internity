import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const baseURL = "http://127.0.0.1:3210";
const browser = await chromium.launch({
  channel: "chrome",
  args: [
    "--use-fake-device-for-media-stream",
    "--use-fake-ui-for-media-stream",
  ],
});
const page = await browser.newPage({
  baseURL,
  viewport: { width: 1280, height: 875 },
});
page.setDefaultTimeout(15000);
const problems = [];
page.on("pageerror", (e) => problems.push(e.message));
const open = async (path) => {
  const r = await page.goto(path);
  assert.ok(r.ok(), path);
  await page.locator("main").waitFor();
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
    path,
  );
};
const btn = (name) => page.getByRole("button", { name, exact: true });
const label = (name) => page.getByLabel(name);
const saved = () =>
  page.waitForResponse((r) => r.url().endsWith("/api/notebook") && r.ok());
const workspace = async () =>
  (await (await page.request.get("/api/export")).json()).workspace;
try {
  await open("/signup");
  await page.getByText("Set up guest practice").click();
  await label(/First name/).fill("Alex");
  await label("Target sector").selectOption("6");
  await btn("Placement year").click();
  await btn("30 min").click();
  await btn("Build my plan").click();
  await page.getByText("Welcome, Alex").waitFor();
  assert.equal((await workspace()).rev, 1);
  await open("/applications");
  await btn("Add application").click();
  await label("Employer").fill("Fictional Systems");
  await label("Role").fill("Software intern");
  await label("Stage").selectOption("Interview");
  await label("Next date").fill("2027-03-21");
  await btn("Save application").click();
  await page.getByText("Application saved").waitFor();
  await btn("Edit").click();
  await label("Next action").fill("Practise");
  await btn("Save changes").click();
  await page.getByText("Application updated").waitFor();
  await page.getByText("Rehearse interview").click();
  await btn("Start interview").waitFor();
  assert.equal(await label("Career path").inputValue(), "6");
  await btn("Start interview").click();
  await page.getByText(/Question 1 of 3/).waitFor();
  console.log(
    "Guest onboarding, goal, applications and interview deep link OK",
  );
  await open("/interviews/studio");
  await page.getByRole("button", { name: /One topic/ }).click();
  await label("Question type").selectOption("Case");
  assert.equal(await page.locator(".mockCounts button").count(), 2);
  await btn("1").click();
  await page.getByText("Timing & job details", { exact: false }).click();
  await label("Answer time").selectOption("0");
  assert.equal(await label("Prep time").isDisabled(), true);
  await btn("Start interview").click();
  await page.getByText(/Question 1 of 1/).waitFor();
  await page.locator(".mockPosition").getByText("Case").waitFor();
  await page.locator(".timer").getByText("Untimed").waitFor();
  await btn("Leave mock").click();
  await page.getByRole("link", { name: "Question bank", exact: true }).click();
  await page.waitForURL("**/interviews/questions");
  await Promise.all([
    saved(),
    page.locator(".promptCard button").first().click(),
  ]);
  await btn("Saved · 1").click();
  assert.equal(await page.locator(".promptCard").count(), 1);
  await page.getByText("Practise answer").click();
  await btn("Record video").click();
  await btn("Stop recording").waitFor();
  await page.locator("video").evaluate((video) => video.play());
  await btn("Stop recording").click();
  await btn("Discard take").waitFor();
  await btn("Finish mock").waitFor();
  await btn("Discard take").click();
  await btn("Skip question").waitFor();
  const answer = label("Answer or transcript");
  await answer.fill("My first answer");
  await btn("Retry answer").click();
  await page.getByText(/Compare with previous/).waitFor();
  await answer.fill(
    "I led the team on our coursework by dividing the testing into pairs.",
  );
  await btn("Self-review").click();
  await page.getByRole("checkbox").first().check();
  await label(/Follow-up/).fill("Here is a private follow-up.");
  await btn("Finish mock").click();
  await btn("Save summary").click();
  await btn("Summary saved").waitFor();
  const recap = await workspace();
  assert.ok(!JSON.stringify(recap).includes("coursework"));
  assert.ok(!JSON.stringify(recap).includes("private follow-up"));
  await page.getByText("View reports").click();
  await page.getByText(/1 self-check ticked/).waitFor();
  console.log("Mock, synthetic camera, bookmark, retry and private summary OK");
  await open("/guides/cv-ats");
  await btn("Mark guide as read").click();
  await btn("Read · mark as unread").waitFor();
  await page.getByText("Outline an example for your CV").click();
  await page.locator("textarea").first().fill("A sample story");
  await page.getByText("1 / 4 parts").waitFor();
  await btn("Teamwork").click();
  assert.equal(await page.locator("textarea").first().inputValue(), "");
  await btn("Leadership · Draft").click();
  assert.equal(
    await page.locator("textarea").first().inputValue(),
    "A sample story",
  );
  assert.ok(!JSON.stringify(await workspace()).includes("A sample story"));
  await open("/coding/challenges/ticket-budget");
  const editor = page.locator(".cm-content");
  await editor.click();
  await page.keyboard.press("Control+a");
  await page.keyboard.insertText(
    "function solve(budget, people) {return Math.floor(budget/people)}",
  );
  await btn("Run tests").click();
  await page.getByText("4 / 4 passed").waitFor();
  await page.getByText("Solved", { exact: true }).waitFor();
  await page.reload();
  await page.getByText("Solved", { exact: true }).waitFor();
  await page.getByText("Try your own input").click();
  await label("Arguments as a JSON array").fill("[12,3]");
  await btn("Run example").click();
  await page.getByText("Custom output").waitFor();
  await open("/coding/hackathons/campus-kitchen");
  await page.getByRole("checkbox").first().check();
  await page.locator("textarea").fill("Sample pitch");
  await btn("Save progress").click();
  await btn("Saved").waitFor();
  await page.reload();
  assert.equal(await page.locator("textarea").inputValue(), "Sample pitch");
  console.log("Worker, test results, custom run and project persistence OK");
  const other = await browser.newPage({ baseURL });
  const foreign = await other.request.get("/api/export");
  assert.deepEqual((await foreign.json()).workspace.items, []);
  const stale = await page.request.post("/api/notebook", {
    data: { rev: 0, kind: "code", id: "doors", value: true },
  });
  assert.equal(stale.status(), 409);
  await open("/applications");
  page.once("dialog", (d) => d.accept());
  await btn("Delete").click();
  await page.getByText("Application deleted").waitFor();
  await page.setViewportSize({ width: 360, height: 820 });
  for (const path of [
    "/onboarding",
    "/applications",
    "/dashboard",
    "/coding",
    "/coding/lessons",
    "/coding/challenges",
    "/coding/challenges/ticket-budget",
    "/coding/hackathons",
    "/coding/hackathons/campus-kitchen",
    "/interviews/studio",
    "/interviews/studio?quick=1",
    "/interviews/questions",
    "/interviews/paths",
    "/interviews/reports",
    "/interviews/stories",
  ])
    await open(path);
  assert.deepEqual(problems, []);
  console.log("Guest isolation, stale writes, deletion and mobile widths OK");
} catch (e) {
  console.error(
    page.url(),
    (await page.locator("body").innerText()).slice(-650),
    problems,
  );
  throw e;
} finally {
  await browser.close();
}
