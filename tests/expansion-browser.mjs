import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
const baseURL = "http://127.0.0.1:3210";
const page = await browser.newPage({ baseURL });
const errors = [];
page.setDefaultTimeout(15000);
page.on("pageerror", (e) => errors.push(e.message));
const btn = (name) => page.getByRole("button", { name, exact: true });
const open = async (path) => {
  console.log(path);
  const r = await page.goto(path);
  assert.ok(r.ok(), path + " " + r.status());
  await page.locator("main").waitFor();
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    path,
  );
};
const request = page.request;
try {
  await open("/practice/library");
  await page.getByRole("link", { name: /Investment banking · 200/ }).click();
  await page.getByText("200 matches", { exact: true }).waitFor();
  await btn("Practise").first().click();
  await page.waitForURL("**/session/*");
  const input = page.locator("input[inputmode=decimal]");
  await input.fill("123");
  await page.getByText("Answer saved", { exact: true }).waitFor();
  await btn("What does this mean?").click();
  await btn("Close explanation").click();
  assert.equal(await input.inputValue(), "123");
  await open("/learn");
  await page.getByPlaceholder(/Try EBITDA/).fill("ebidta");
  await btn("EBITDA").click();
  await page.getByRole("dialog").getByText(/£85k/).waitFor();
  await page.keyboard.press("Escape");
  assert.equal(
    await btn("EBITDA").evaluate((el) => document.activeElement === el),
    true,
  );
  await open("/practice?cat=0&skill=Advanced%20data%20interpretation");
  await page.getByLabel("Difficulty").selectOption("2");
  assert.equal(
    await page
      .getByRole("combobox", { name: "Skill", exact: true })
      .inputValue(),
    "Advanced data interpretation",
  );
  await page.getByLabel("Difficulty").selectOption("-1");
  await page
    .getByLabel("Case collection")
    .selectOption({ label: "Harbour Lane · Acquisition shortlist" });
  await page.getByText("Explore data before starting").click();
  await btn("Compare").click();
  await page.getByLabel("Compare with").selectOption("2");
  await page
    .getByRole("combobox", { name: "Questions", exact: true })
    .selectOption("1");
  await btn("Start practice").click();
  await page.waitForURL("**/session/*");
  await btn("What does this mean?").click();
  await btn("Close explanation").click();
  await page.setViewportSize({ width: 375, height: 800 });
  await btn("View data").click();
  await btn("Answer").click();
  await btn("Save question").click();
  await btn("Saved").waitFor();
  await page.reload();
  await btn("Saved").waitFor();
  await btn("Finish").click();
  await btn("Confirm submission").click();
  await page.waitForURL("**/reports/*");
  await page.getByText(/Review exhibits/).waitFor();
  const config = {
    action: "start",
    mode: "Learn",
    selection: ["roster-0"],
    cat: 5,
    role: 1,
    level: 0,
    skill: "",
    seconds: 0,
    count: 1,
    calculator: false,
  };
  assert.equal(
    (
      await request.post("/api/attempts", { data: { ...config, seconds: 30 } })
    ).status(),
    400,
  );
  const s = await (
    await request.post("/api/attempts", { data: config })
  ).json();
  await open("/session/" + s.id);
  await btn("Asha Monday unknown").click();
  await btn("Undo").click();
  await btn("Redo").click();
  await page.reload();
  await btn("Asha Monday confirmed").waitFor();
  console.log("Notes restored");
  for (const [i, v] of [..."312132"].entries())
    await page
      .locator(".gridBoard select")
      .nth([0, 2, 4, 1, 3, 5][i])
      .selectOption(v);
  await page.getByText("Timetable saved").waitFor();
  await btn("Check answer").click();
  await page.getByText(/Correct · Monday/).waitFor();
  const exam = await (
    await request.post("/api/attempts", {
      data: {
        ...config,
        cat: 0,
        level: -1,
        mode: "Exam",
        selection: undefined,
        skill: "Advanced data interpretation",
        duration: 600,
      },
    })
  ).json();
  assert.ok(exam.deadline);
  assert.equal(exam.questions[0].key, undefined);
  await open("/session/" + exam.id);
  assert.equal(await btn("What does this mean?").count(), 0);
  assert.equal(
    (
      await request.post("/api/attempts", {
        data: { action: "check", id: exam.id, rev: 0, i: 0, answer: "1" },
      })
    ).status(),
    400,
  );
  assert.equal(
    (await request.post("/api/content", { data: {} })).status(),
    403,
  );
  for (let i = 0; i < 2; i++)
    assert.ok(
      (
        await request.post("/api/attempts", {
          data: { action: "submit", id: exam.id, rev: 0 },
        })
      ).ok(),
    );
  await open("/practice?cat=0&skill=Estimation");
  await btn("30s sprint").click();
  await page.getByText(/30 seconds total/).waitFor();
  await btn("Start assessment").click();
  await page.waitForURL("**/session/*");
  assert.equal(await btn("Check answer").count(), 0);
  await open("/practice?topic=1");
  await page.getByText(/Make a market · 8/).click();
  await page.getByLabel("Bid", { exact: true }).fill("102");
  assert.ok(await btn("Quote round 1 of 8").isDisabled());
  await page.getByLabel("Bid", { exact: true }).fill("99");
  for (let i = 1; i <= 8; i++) await btn("Quote round " + i + " of 8").click();
  await page.getByText(/Final result including/).waitFor();
  await btn("Reset market").click();
  await open("/learn?term=call");
  const sheet = page.getByRole("dialog");
  await sheet.getByText("Go deeper", { exact: true }).click();
  await sheet.getByText(/model price today £10.45/).waitFor();
  await sheet.getByLabel(/Share price today/).press("ArrowRight");
  await sheet.getByText(/model price today £11.1/).waitFor();
  await sheet.getByText("Reset example").click();
  await sheet.getByText(/model price today £10.45/).waitFor();
  await open("/interviews/studio?q=oral-ebitda");
  await page
    .getByText(/An online shop’s EBITDA/)
    .first()
    .waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Learn, exhibits, mobile, grids, redaction, repeated submission, permissions and interview links passed",
  );
} finally {
  await browser.close();
}
