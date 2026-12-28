import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const baseURL = process.argv[2] ?? "http://127.0.0.1:3210";
// Supply a Premium test storage state after the base URL for full sets.
const storageState = process.argv[3];
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await browser.newPage({
    baseURL,
    storageState,
    viewport: { width: 360, height: 760 },
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.addInitScript(() => {
    window.deviceRequests = 0;
    if (navigator.mediaDevices)
      navigator.mediaDevices.getUserMedia = async () => {
        window.deviceRequests++;
        throw new Error("No device access during tests");
      };
  });
  p.setDefaultTimeout(30000);
  const main = p.locator("main");
  const click = (name) =>
    main.getByRole("button", { name, exact: true }).click();
  const fits = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    );
  await p.goto("/mocks?role=software&mode=video&set=99");
  await p.waitForLoadState("networkidle");
  if (!storageState) {
    await main
      .getByRole("heading", { name: "Rehearse your interview" })
      .waitFor();
    assert.equal(
      await main.getByLabel("Role", { exact: true }).inputValue(),
      "software",
    );
    assert.equal(await main.getByText("Start Set 99").count(), 0);
    await main.getByLabel(/Company/).fill("Example firm");
    await fits();
    await main.getByRole("button", { name: /Try a video interview/ }).click();
    await p.waitForURL("**/plan/interview?**", { waitUntil: "networkidle" });
    await main.getByText("Two interview questions").waitFor();
    const url = new URL(p.url());
    assert.equal(url.pathname, "/plan/interview");
    assert.equal(url.searchParams.get("career"), "software");
    assert.equal(url.searchParams.get("company"), "Example firm");
    await click("Start interview");
    await click("Start answer");
    assert.equal(
      await main.getByLabel("Include microphone audio").isChecked(),
      false,
    );
    await main.locator("textarea").fill("Test response stored in memory only");
    await click("Review answer");
    const checks = main.locator("fieldset input");
    assert.equal(await checks.count(), 4);
    for (let i = 0; i < 3; i++) await checks.nth(i).check();
    await click("Finish question");
    await main.getByText(/You marked 3 of 4 points covered/).waitFor();
    await click("Start technical question");
    await click("Start answer");
    await main.locator("textarea").fill("Test response");
    await click("Review answer");
    for (let i = 0; i < 3; i++) await checks.nth(i).check();
    await click("Finish interview");
    await main.getByText(/You marked 3 of 4 points covered/).waitFor();
    assert.equal(await p.evaluate(() => window.deviceRequests), 0);
    assert.doesNotMatch(
      await p.evaluate(() => JSON.stringify(localStorage)),
      /Test response/,
    );
    await fits();
    assert.deepEqual(errors, []);
    console.log(
      "Free video interview, typed response, self-review, mobile and privacy passed.",
    );
  } else {
    await main.getByText(/Five questions with follow-ups/).waitFor();
    await fits();
    await main.getByPlaceholder("Choose or type a firm").fill("Example firm");
    await click("Start Set 99");
    await click("Start interview");
    await main.getByText(/Imagine joining Example firm/).waitFor();
    for (let i = 0; i < 5; i++) {
      await main
        .getByText(new RegExp("Question " + (i + 1) + " of 5"))
        .waitFor();
      await fits();
      await click("Start answer");
      assert.equal(
        await main.getByLabel("Include microphone audio").isChecked(),
        false,
      );
      await main
        .locator("textarea")
        .fill("Test response stored in memory only " + i);
      await click("Review answer");
      const checks = main.locator("fieldset input");
      assert.equal(await checks.count(), 4);
      for (let j = 0; j < 3; j++) await checks.nth(j).check();
      await fits();
      await click(i === 4 ? "Finish interview" : "Next question");
    }
    assert.match(await main.locator("h1").innerText(), /75\s*\/\s*100/);
    await main.locator("summary").first().click();
    assert.match(await main.innerText(), /Practise/);
    assert.equal(await p.evaluate(() => window.deviceRequests), 0);
    const data = await p.evaluate(() => JSON.stringify(localStorage));
    assert.doesNotMatch(data, /Test response|Example firm/);
    assert.match(data, /software\.video\.99/);
    await click("Take the paired test");
    await main.getByText(/Software development \/ Set 99/).waitFor();
    await click("Exit");
    await click("Leave set");
    await click("Video interviews");
    await main.getByText("1 of 100 complete").waitFor();
    assert.deepEqual(errors, []);
  }
  // Exercise MediaRecorder with an in-memory canvas. Never request a real device.
  const preview = await browser.newPage({ baseURL, storageState });
  preview.setDefaultTimeout(30000);
  preview.on("pageerror", (e) => errors.push(e.message));
  await preview.addInitScript(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 160;
    canvas.height = 90;
    const ctx = canvas.getContext("2d");
    const stream = canvas.captureStream(10);
    const frame = setInterval(() => {
      ctx.fillStyle = "#143462";
      ctx.fillRect(0, 0, 160, 90);
    }, 80);
    window.testClip = { stream, requests: [] };
    navigator.mediaDevices.getUserMedia = async (opts) => {
      window.testClip.requests.push(opts);
      return stream;
    };
    window.addEventListener("pagehide", () => clearInterval(frame));
  });
  await preview.goto("/mocks?mode=video");
  const press = (name) =>
    preview.getByRole("button", { name, exact: true }).click();
  if (storageState) await press("Start Set 01");
  else {
    await preview
      .getByRole("button", { name: /Try a video interview/ })
      .click();
    await preview.waitForURL("**/plan/interview?**", {
      waitUntil: "networkidle",
    });
  }
  await press("Start interview");
  await press("Start answer");
  await press("Record silent video");
  await preview.waitForFunction(
    () =>
      document.querySelector('video[aria-label="Muted camera preview"]')
        .currentTime > 0,
  );
  await press("Stop recording");
  await preview.getByLabel("Your recorded answer").waitFor();
  assert.deepEqual(
    await preview.evaluate(() => window.testClip.requests.map((o) => o.audio)),
    [false],
  );
  assert.ok(
    await preview.evaluate(() =>
      window.testClip.stream.getTracks().every((t) => t.readyState === "ended"),
    ),
  );
  await press("Review answer");
  await press(storageState ? "Next question" : "Finish question");
  if (!storageState)
    await preview.getByText("Start technical question").waitFor();
  assert.equal(await preview.locator("video[src]").count(), 0);
  assert.deepEqual(errors, []);
  console.log(
    "Synthetic silent video, preview, playback, track shutdown and clip clearing passed.",
  );
  if (storageState)
    console.log(
      "Interview personalisation, mobile layout, five typed answers, feedback, privacy and paired test passed.",
    );
} finally {
  await browser.close();
}
