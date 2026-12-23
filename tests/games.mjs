// Full rounds with real browser time and real local session saves, including memory delays.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { games, gameUrl, stimulus } from "../lib/games.ts";
import { answer } from "../lib/gameEngine.ts";

const baseURL = "http://127.0.0.1:3210";
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
const sessions = games.filter(
  ([name]) => !process.argv[2] || name === process.argv[2],
);
assert.ok(sessions.length || process.argv[2] === "practice");
async function play(game) {
  const [name, , , count] = game;
  const p = await browser.newPage({
    baseURL,
    hasTouch: true,
    viewport: { width: 360, height: 740 },
  });
  p.setDefaultTimeout(15000);
  p.on("pageerror", (e) => errors.push(name + " " + e.message.slice(-420)));
  const btn = (t) => p.getByRole("button", { name: t, exact: true });
  const response = p.locator(".playBoard[data-stage=answer]");
  const keys = p.locator(".responseKey");
  const fits = async () => {
    const check = await p.evaluate(
      () =>
        document.documentElement.scrollWidth <= innerWidth &&
        [...document.querySelectorAll(".responseKey")].every(
          (el) =>
            el.getBoundingClientRect().bottom <= innerHeight + 1 &&
            el.scrollWidth <= el.clientWidth + 1,
        ),
    );
    assert.ok(check, name + " board should fit");
  };
  try {
    // These cases exercise the account-scored engine. The practice circuit
    // is covered separately with its own clock and local results.
    await p.goto(gameUrl(name) + "&classic=1");
    await btn("Try 3 practice rounds").click();
    await p.keyboard.press("1"); // input should have no effect during the lead-in
    await response.waitFor();
    await fits();
    if (name === "Signal Dock") {
      assert.ok(
        await p
          .locator(".arrowSignal")
          .evaluate(
            (el) =>
              getComputedStyle(el).color !==
              getComputedStyle(el).backgroundColor,
          ),
      );
      await btn("Pause").click();
      await btn("Resume practice").click();
      await response.waitFor();
      await p.waitForTimeout(2100);
      assert.ok(await response.isVisible());
    }
    if (name === "Beacon Trail") {
      await btn("Replay sequence").click();
      await p.locator(".flashGrid .flash").waitFor();
      await p.keyboard.press("1");
      assert.equal(await keys.count(), 0);
      await response.waitFor();
    }
    await keys.first().tap();
    await btn("Continue").waitFor();
    assert.ok(await p.locator(".gameReview p").innerText());
    await btn("Leave game").click();
    await p.getByRole("button", { name: new RegExp(name) }).click();
    if (["Signal Dock","Dispatch Filter","Harbour Dispatcher","Beacon Trail"].includes(name))
      await p.getByRole("link", { name: "Original drill & account reports" }).click();
    const started = p.waitForResponse(
      (r) =>
        r.url().endsWith("/api/attempts") && r.request().method() === "POST",
    );
    await btn("Start " + count + " scored rounds").click();
    const s = await (await started).json();
    assert.equal(s.game, name);
    for (let i = 0; i < count; i++) {
      await p
        .getByText("Scored · " + (i + 1) + " of " + count, { exact: true })
        .waitFor();
      await response.waitFor();
      if (!i) await fits();
      const item = stimulus(name, s.seed, i, s.version);
      assert.equal(await keys.count(), item.options.length);
      let choice = answer(name, s.seed, i, s.version);
      if (choice === -1) continue;
      await p.waitForTimeout(185);
      if (i === 0 && name === "Priority Grid") choice = (choice + 1) % 4;
      if (i % 3 === 0) await keys.nth(choice).tap();
      else if (i % 3 === 1 && item.options.length === 2)
        await p.keyboard.press(choice ? "ArrowRight" : "ArrowLeft");
      else await p.keyboard.press(item.options.length === 2 && choice === 1 ? "0" : String(choice + 1));
    }
    await p.waitForURL("**/reports/*", { timeout: 25000 });
    await p.getByText("Round results").waitFor();
    const expected = count - Number(name === "Priority Grid");
    const summary = await p
      .getByText(/Overall ·/)
      .first()
      .innerText();
    assert.equal(summary, "Overall · " + expected + " / " + count + " correct");
    if (name === "Priority Grid") {
      await p.getByText("Practise mistakes (1)").click();
      await p.getByText("Practice · 1 of 1", { exact: true }).waitFor();
      await response.waitFor();
      const original = stimulus(name, s.seed, 0, s.version);
      assert.deepEqual(
        await p.locator(".jobsCue tbody tr td").allTextContents(),
        original.label.split("\n").flatMap((row) => {
          const [duration, deadline] = row.match(/\d+/g);
          return [duration + "h", "Hour " + deadline];
        }),
      );
      await keys.nth(answer(name, s.seed, 0, s.version)).click();
      await p.getByText("Correct", { exact: true }).waitFor();
    } else {
      await p.getByRole("link", { name: "Play again" }).click();
      await btn("Try 3 practice rounds").waitFor();
      assert.equal(await p.locator("h1").innerText(), name);
    }
    console.log(name, summary);
  } catch (e) {
    console.error(
      name,
      p.url(),
      (
        await p
          .locator("main")
          .innerText({ timeout: 1100 })
          .catch(() => "")
      ).slice(0, 390),
      e.message.slice(-380),
    );
    errors.push(name + " " + e.message.slice(-380));
  } finally {
    await p.close();
  }
}
async function checkPractice() {
  const p = await browser.newPage({
    baseURL,
    viewport: { width: 1280, height: 800 },
  });
  const btn = (t) => p.getByRole("button", { name: t, exact: true });
  p.setDefaultTimeout(9000);
  try {
    await p.goto(gameUrl("Detail Scanner"));
    await btn("6").click();
    await btn("Try 6 practice rounds").click();
    const answer = async (wrong) => {
      const lines = await p.locator(".codeCue>div").allTextContents();
      assert.equal(lines.length, 2);
      await p.keyboard.press((lines[0] === lines[1]) !== wrong ? "1" : "0");
    };
    let missed;
    for (let j = 0; j < 6; j++) {
      await p.locator(".codeCue").waitFor();
      if (j === 0) {
        await p.evaluate(() => window.dispatchEvent(new Event("blur")));
        await btn("Resume practice").click();
        await p.locator(".codeCue").waitFor();
      }
      if (j === 2) missed = await p.locator(".codeCue").innerText();
      await answer(j === 2);
      await p
        .getByText(j === 2 ? "Incorrect" : "Correct", { exact: true })
        .waitFor();
      await btn("Continue").click();
    }
    await p.getByText("5 of 6 correct").waitFor();
    await btn("Retry mistakes").click();
    await p.locator(".codeCue").waitFor();
    assert.equal(await p.locator(".codeCue").innerText(), missed);
    await answer(false);
    await btn("Continue").click();
    await p.getByText("1 of 1 correct").waitFor();
    await btn("New practice set").click();
    await p.getByText("Practice · 1 of 6", { exact: true }).waitFor();
    await p.goto(gameUrl("Orbit Control"));
    await btn("Timed").click();
    await btn("Try 3 practice rounds").click();
    await p.getByText("Time’s up", { exact: true }).waitFor();
    await p.goto(gameUrl("Signal Dock") + "&classic=1");
    await btn("Timed").click();
    await btn("Try 3 practice rounds").click();
    await p.keyboard.press("ArrowLeft");
    await p.getByText("False start", { exact: true }).waitFor();
    console.log(
      "Desktop practice, interruptions, explanations, retries, timing and early presses OK",
    );
  } finally {
    await p.close();
  }
}
try {
  if (!process.argv[2] || process.argv[2] === "practice") await checkPractice();
  // Start the slower games first. Limit simultaneous Chrome tabs on development machines.
  sessions.sort(
    (a, b) =>
      Number([0, 1, 4, 10, 11].includes(games.indexOf(b))) -
      Number([0, 1, 4, 10, 11].includes(games.indexOf(a))),
  );
  async function runNext() {
    while (sessions.length) await play(sessions.shift());
  }
  await Promise.all(Array.from({ length: 4 }, runNext));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
