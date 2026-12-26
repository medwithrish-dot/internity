import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const baseURL = process.argv[2] ?? "http://127.0.0.1:3210";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await browser.newPage({
    baseURL,
    viewport: { width: 360, height: 780 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(12000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.addInitScript(() => {
    // A silent synthetic video track and a synthetic transcript only.
    // This test never calls a browser device or speech provider.
    const state = (window.testMedia = {
      audioRequests: [],
      streams: [],
      started: 0,
      aborted: 0,
      delay: false,
      revoked: 0,
    });
    const original = URL.revokeObjectURL;
    URL.revokeObjectURL = (url) => {
      state.revoked++;
      original(url);
    };
    navigator.mediaDevices.getUserMedia = async ({ audio }) => {
      state.audioRequests.push(audio);
      const canvas = document.createElement("canvas");
      canvas.width = 160;
      canvas.height = 90;
      const ctx = canvas.getContext("2d");
      const stream = canvas.captureStream(10);
      state.streams.push(stream);
      const id = setInterval(() => {
        if (!stream.active) return clearInterval(id);
        ctx.fillRect(0, 0, 160, 90);
      }, 50);
      if (state.delay)
        await new Promise((resolve) => {
          state.grant = resolve;
        });
      return stream;
    };
    class MockSpeech {
      start() {
        state.started++;
        this.onresult({
          resultIndex: 0,
          results: [
            {
              isFinal: true,
              0: {
                transcript:
                  "During my project I built a report because our team needed a better check.",
              },
            },
            { isFinal: false, 0: { transcript: "It saved 8 hours." } },
          ],
        });
      }
      abort() {
        state.aborted++;
      }
    }
    window.SpeechRecognition = window.webkitSpeechRecognition = MockSpeech;
  });
  const main = p.locator("main");
  const click = (name) =>
    main.getByRole("button", { name, exact: true }).click();
  const fits = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    );
  await p.goto("/interviews");
  await main
    .getByRole("link", { name: "Video interview", exact: true })
    .click();
  await click("Write your own");
  assert.ok(
    await main.getByRole("button", { name: "Start practice" }).isDisabled(),
  );
  await main.getByLabel("Subject (optional)").fill("Checking facts");
  const prompt = "When did your team have to change a plan?";
  await main.getByLabel("Your question", { exact: true }).fill(prompt);
  await fits();
  await click("Start practice");
  await main.getByText(prompt, { exact: true }).waitFor();
  await main.getByText(/Checking facts/).waitFor();
  await click("Start answer");
  assert.equal(await main.getByLabel("Live transcription").isDisabled(), true);
  await main.getByLabel("Include microphone audio").check();
  await main.getByLabel("Live transcription").check();
  assert.deepEqual(await p.evaluate(() => window.testMedia.audioRequests), []);
  await click("Record and transcribe");
  await p.waitForFunction(
    () => document.querySelector("video").currentTime > 0,
  );
  await main.getByText("It saved 8 hours.").waitFor();
  await fits();
  await click("Review answer");
  await main.getByLabel("Your recorded answer").waitFor();
  assert.match(
    await main.getByLabel("Edit transcript").inputValue(),
    /saved 8 hours/,
  );
  await main.getByText("8/10", { exact: true }).waitFor();
  await main.getByLabel("Your reflection").fill("I want to keep this example.");
  await click("Try the same question again");
  await main.getByText(prompt, { exact: true }).waitFor();
  await click("Start answer");
  assert.equal(
    await main.getByLabel("Include microphone audio").isChecked(),
    false,
  );
  await click("Record silent video");
  await p.waitForFunction(
    () => document.querySelector("video").currentTime > 0,
  );
  await main
    .getByLabel("Your answer or transcript")
    .fill(
      "During my project I built a report because the team needed a check. It saved 9 hours. I learnt to plan.",
    );
  await click("Review answer");
  await main.getByLabel("Your recorded answer").waitFor();
  await main.getByText("10/10", { exact: true }).waitFor();
  await main.getByText("8/10", { exact: true }).waitFor();
  await main.getByText(/Check the figures/).waitFor();
  assert.equal(await main.locator("video[src]").count(), 2);
  await fits();
  await p.setViewportSize({ width: 1200, height: 780 });
  await fits();
  assert.deepEqual(
    await p.evaluate(() => {
      const s = window.testMedia;
      return [
        s.audioRequests,
        s.started,
        s.aborted,
        s.streams.every((x) => !x.active),
      ];
    }),
    [[true, false], 1, 1, true],
  );
  await click("Choose another question");
  await p.waitForFunction(() => window.testMedia.revoked >= 2);
  await click("Random question");
  await click("Start practice");
  await click("Start answer");
  await p.evaluate(() => {
    window.testMedia.delay = true;
  });
  await click("Record silent video");
  await click("Cancel request");
  await p.evaluate(() => window.testMedia.grant());
  await p.waitForFunction(() =>
    window.testMedia.streams.every((x) => !x.active),
  );
  await click("Exit");
  await click("Choose a question");
  await main.getByLabel("Question", { exact: true }).selectOption({ index: 2 });
  await click("Start practice");
  await click("Start answer");
  assert.doesNotMatch(
    await p.evaluate(() => JSON.stringify(localStorage)),
    /Checking facts|saved 8 hours|team needed/,
  );
  assert.deepEqual(errors, []);
  console.log(
    "Interview bank, manual and random modes, synthetic speech and video, privacy, delayed grants, two takes, scoring and responsive sizing passed.",
  );
} finally {
  await browser.close();
}
