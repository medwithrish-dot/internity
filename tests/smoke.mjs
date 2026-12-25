import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const baseURL = "http://127.0.0.1:3210";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 1280, height: 900 },
  });
  const problems = [];
  page.on("pageerror", (e) => problems.push(e.message));
  page.setDefaultTimeout(15000);
  const btn = (name) => page.getByRole("button", { name, exact: true });
  const open = async (path) => {
    const r = await page.goto(path);
    assert.ok(r.ok(), path + " " + r.status());
    await page.locator("main").waitFor();
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
      path,
    );
  };
  await open("/");
  const sample = page.locator(".sampler");
  await sample.getByText("238", { exact: true }).click();
  await sample.getByText("Answer · 240").waitFor();
  await sample.getByText("Try again").click();
  await sample.getByText("240", { exact: true }).click();
  await sample.getByText("Correct", { exact: true }).waitFor();
  await page.getByRole("link", { name: "Try a free mock" }).click();
  await page.getByRole("heading", { name: "Mock library" }).waitFor();
  await open("/practice");
  await page.getByRole("link", { name: "Custom set", exact: true }).click();
  await page.getByLabel("Category").selectOption("2");
  await page.getByRole("combobox", { name: "Questions" }).selectOption("2");
  await btn("Start practice").click();
  await page.waitForURL("**/session/*");
  await btn("Save question").click();
  await btn("Saved").waitFor();
  await page.locator(".option").first().click();
  await btn("Check answer").click();
  await page.getByRole("status").first().waitFor();
  await page.reload();
  await btn("Saved").waitFor();
  await btn("Next").click();
  await btn("Finish").click();
  await btn("Confirm submission").click();
  await page.waitForURL("**/reports/*");
  await page.getByText(/1 attempted/).waitFor();
  const stranger = await browser.newContext({ baseURL });
  const id = page.url().split("/").at(-1);
  const r = await stranger.request.post("/api/attempts", {
    data: { id, action: "delete", rev: 4 },
  });
  assert.equal(r.status(), 404);
  assert.equal((await stranger.request.get("/api/export")).status(), 200);
  assert.equal(
    (await (await stranger.request.get("/api/export")).json()).sessions.length,
    0,
  );
  console.log(
    "Practice, bookmark, resume, feedback, report and guest isolation OK",
  );
  const start = {
    action: "start",
    role: 0,
    mode: "Exam",
    cat: 0,
    level: -1,
    count: 3,
    seconds: 30,
    calculator: true,
    skill: "",
  };
  const res = await page.request.post("/api/attempts", { data: start });
  const s = await res.json();
  assert.ok(s.id, JSON.stringify(s));
  assert.equal(
    s.questions.some((q) => q.key || q.why || q.hint),
    false,
  );
  assert.equal(
    (await page.request.post("/attempts", { data: start })).status(),
    429,
  );
  assert.equal(
    (await page.request.post("/api/cv/upload", { data: {} })).status(),
    410,
  );
  assert.equal(
    (await page.request.post("/api/interview", { data: {} })).status(),
    403,
  );
  await open("/session/" + s.id);
  await btn("Submit session").click();
  await btn("Confirm submission").click();
  await page.waitForURL("**/reports/*");
  await page.getByText(/0 attempted/).waitFor();
  console.log("Exam, guest cap, private keys, disabled CV and AI gates OK");
  assert.equal(
    (await page.request.post("/api/content", { data: {} })).status(),
    403,
  );
  await open("/interviews");
  await page.getByRole("link", { name: "Start interview" }).click();
  await page
    .locator("textarea")
    .fill("I checked the totals against the raw entries.");
  await btn("Self-review").click();
  await btn("Next").click();
  await btn("Skip question").click();
  await btn("Skip question").click();
  await page.getByText("Rehearsal complete").waitFor();
  await open("/games");
  assert.equal(await page.locator(".gameCard .gameArt").count(), 19);
  await btn("Memory").click();
  assert.equal(await page.locator(".gameCard").count(), 5);
  await page.getByRole("button", { name: /Beacon Trail/ }).click();
  await btn("Leave game").click();
  await btn("All games").waitFor();
  assert.equal(await btn("Memory").getAttribute("aria-pressed"), "true");
  await btn("All games").click();
  await page.getByRole("button", { name: /Signal Dock/ }).click();
  await btn("Start game").click();
  await page.locator(".arrow-row").waitFor();
  assert.equal(await page.locator(".target-slot").count(), 5);
  assert.deepEqual(await page.locator(".speed-choices kbd").allTextContents(), ["1","0"]);
  await btn("Leave game").click();
  await page.getByRole("button", { name: /Signal Dock/ }).click();
  await page.getByRole("link", { name: "Original drill & account reports" }).click();
  await btn("Try 3 practice rounds").click();
  for (let j = 0; j < 3; j++) {
    await page.locator(".arrowSignal").waitFor();
    await page.keyboard.press("1");
    await btn("Continue").click();
  }
  await btn("Start 40 scored rounds").click();
  for (let j = 0; j < 40; j++) {
    await page
      .getByText("Scored · " + (j + 1) + " of 40", { exact: true })
      .waitFor();
    await page.keyboard.press("1");
  }
  await page.waitForURL("**/reports/*");
  await page.getByText("Round results").waitFor();
  console.log("Interview rehearsal and keyboard game submission OK");
  await page.setViewportSize({ width: 375, height: 820 });
  for (const url of [
    "/",
    "/learn",
    "/guides/cv-ats",
    "/account",
    "/dashboard",
    "/games",
    "/interviews",
    "/login",
    "/signup",
    "/pricing",
    "/assessments",
    "/practice",
  ])
    await open(url);
  assert.deepEqual(problems, []);
  console.log("Mobile widths and browser runtime OK");
} finally {
  await browser.close();
}
