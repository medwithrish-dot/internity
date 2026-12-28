import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://127.0.0.1:3210";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(18000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  const fits = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  await p.goto(base + "/");
  const pitch = await p.locator("main").innerText();
  assert.ok(
    pitch.includes("personalised feedback") &&
      pitch.includes("5,000") &&
      !/replay/i.test(pitch),
  );
  await fits();
  await p.setViewportSize({ width: 360, height: 840 });
  await fits();
  const query = "?career=law&company=Linklaters";
  await p.goto(base + "/plan/assessment" + query);
  await click("Start assessment");
  await p.locator("input[name=q0]").first().check();
  await click("Finish set");
  await click("Submit now");
  await p.getByText("Behavioural feedback", { exact: true }).waitFor();
  await p.getByText("Apply your feedback to Linklaters").waitFor();
  await fits();
  console.log("Homepage, starter and employer feedback passed");
  await p.goto(base + "/plan/interview" + query);
  await click("Start interview");
  await click("Start answer");
  await p
    .locator("textarea")
    .first()
    .fill(
      "I worked with a society because our deadline was close. I checked the client requirements and shared my findings.",
    );
  await click("Review answer");
  await p.getByText("Your transcript feedback report").waitFor();
  await p.getByText("Apply your feedback to Linklaters").waitFor();
  await fits();
  assert.deepEqual(errors, []);
  console.log("Video report passed");
} finally {
  await browser.close();
}
