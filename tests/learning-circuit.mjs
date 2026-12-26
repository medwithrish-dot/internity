// Run against a local preview with node tests/learning-circuit.mjs.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { dialTravel } from "../components/arcade/learning.js";

const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];

async function exercise(name, width, test) {
  const page = await browser.newPage({
    baseURL: "http://127.0.0.1:3210",
    viewport: { width, height: width < 500 ? 660 : 780 },
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.setDefaultTimeout(10000);
  const step = (ms) => page.clock.fastForward(ms);
  const click = (selector) =>
    page.locator(selector).evaluate((el) => el.click());
  const press = (key) => page.keyboard.press(key);
  const text = (selector) => page.locator(selector).textContent();
  const fits = async (selector) => {
    const layout = await page.locator(selector).evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return [
        document.documentElement.scrollWidth <= innerWidth,
        rect.top >= 0,
        rect.bottom <= innerHeight,
        rect.width >= 24,
      ];
    });
    assert.ok(
      layout.every(Boolean),
      name + " layout at " + width + "px " + selector + " " + layout,
    );
  };
  try {
    const base = Date.UTC(2026, 1, 1);
    await page.clock.install({ time: base });
    await page.goto("/games?game=" + encodeURIComponent(name));
    await page.locator(".launch").waitFor();
    if (name === "Daybreak") {
      const shapes = await page.locator(".lr-guide .lr-stamp span").allTextContents();
      assert.equal(new Set(shapes).size, 8);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await page.clock.pauseAt(base + 3600000);
    if (name === "Daybreak") {
      // The examples must never advance automatically or record a score.
      await step(60000);
      assert.equal(await page.locator(".clock-label").count(), 0);
      assert.equal(await page.locator(".lr-demo .lr-history div span").count(), 5);
      assert.deepEqual(await page.locator(".lr-demo .lr-stamp span").allTextContents(), ["Circle","Square"]);
      await press(width < 500 ? "0" : "1");
      assert.match(await text(".lr-lesson-note"), width < 500 ? /You matched Night, but Day was more likely/ : /Good pick. Day was more likely/);
      assert.match(await text(".lr-lesson-note"), /70%/);
      await press("0");
      assert.equal(await page.locator(".lr-picked").getAttribute("data-demo"), width < 500 ? "0" : "1");
      await click("[data-another]");
      assert.deepEqual(await page.locator(".lr-demo .lr-stamp span").allTextContents(), ["Clover","Circle"]);
      await click('[data-demo="0"]');
      assert.match(await text(".lr-odds"), /10% Day · 90% Night/);
      await click("[data-another]");
      assert.equal(await page.locator(".lr-demo .lr-picked, .game-personal").count(), 0);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await click(".launch");
    await test({ page, width, step, click, press, text, fits });
    console.log(name, width, "px passed");
  } finally {
    await page.close();
  }
}

async function daybreak({ page, width, step, click, press, text, fits }) {
  await fits('[data-choice="1"]');
  await fits('[data-choice="0"]');
  const pairs = [];
  const confidence = [10, 0, 5, 9, 1];
  for (let i = 0; i < 77; i++) {
    const final = i >= 72;
    const pair = await page.locator(".lr-stamp span").allTextContents();
    assert.equal(pair.length, 2);
    const key = pair.join(" + ");
    assert.notEqual(key, pairs.at(-1));
    pairs.push(key);
    assert.equal(
      await text(".run-label"),
      final
        ? "Prediction " + (i - 71) + " of 5"
        : "Round " + (i + 1) + " of 72",
    );
    assert.equal(await text(".run-status"), i < 16 ? "Warm-up · Unscored" : final ? "Pick, then rate" : "Scoring on");
    if(i === 16) assert.match(await text(".lr-outcome"), /Scoring starts now/);
    if (i === 0) {
      await press("Escape");
      assert.match(await text(".lr-reminder"), /Day \(1\) or Night \(0\)/);
      await step(4000);
      await press("Escape");
      await step(100);
      assert.equal(await text(".lr-sky-question"), "Which sky is more likely?");
    }
    if (i === 18) {
      await step(3010);
      assert.match(await text(".lr-outcome"), /Time ran out/);
    } else if (i % 3 === 0) await click('[data-choice="0"]');
    else await press(i % 2 ? "1" : "0");
    if (final) {
      const n = confidence[i - 72];
      assert.equal(await text(".run-status"), "Untimed rating");
      assert.equal(await page.locator(".lr-scale button").count(), 11);
      assert.ok(await page.locator(".lr-save").isDisabled());
      assert.equal(await text(".clock-label"), "");
      await step(4500);
      if (i === 72) {
        await fits("[data-rating='0']");
        await fits(".lr-save");
        await press("End");
      } else if (i === 73) await press("Home");
      else if (i === 74) await press("5");
      else await click('[data-rating="' + n + '"]');
      assert.equal(await text(".lr-scale [aria-pressed=true]"), String(n));
      if (i < 75) await press("Enter");
      else await click(".lr-save");
      assert.match(await text(".lr-post"), /Confidence recorded/);
    }
    assert.match(await text(".lr-sky-question"), /Day appeared|Night appeared/);
    await step(1020);
  }
  const unique = new Set(pairs.slice(0, 72));
  assert.equal(unique.size, 8);
  assert.equal(new Set(pairs.slice(72)).size, 5);
  for (const pair of unique)
    assert.equal(pairs.slice(0, 72).filter((p) => p === pair).length, 9);
  const details = await page.locator(".round-row span").allTextContents();
  assert.equal(details.length, 77);
  const marks=await page.locator(".round-row strong").allTextContents();
  await click(".lr-breakdown summary");
  const breakdown=await page.locator(".lr-breakdown tbody tr").allTextContents();
  assert.equal(breakdown.length, 8);
  assert.equal(breakdown.filter(line=>line.includes("Unscored")).length,1);
  const odds = new Map();
  let possible = 0,
    earned = 0,
    matches = 0;
  for (let i = 0; i < 77; i++) {
    const line = details[i];
    const chance = Number(line.match(/(\d+)% day/)[1]);
    if (odds.has(pairs[i])) assert.equal(odds.get(pairs[i]), chance);
    odds.set(pairs[i], chance);
    if (i >= 72)
      assert.ok(line.includes("Confidence " + confidence[i - 72] + "/10"));
    const choice =
      i === 18 ? "No answer" : i % 3 === 0 || i % 2 === 0 ? "Night" : "Day";
    assert.ok(line.startsWith(choice));
    if (line.includes(choice + " drawn")) matches++;
    assert.equal(marks[i]==="Unscored",i<16 || chance===50);
    if (i < 16) continue;
    const weight = Math.abs(100 - 2 * chance);
    const bestPick=choice === (chance > 50 ? "Day" : "Night");
    if(weight) assert.equal(marks[i],(bestPick ? weight : 0)+"/"+weight);
    possible += weight;
    if (bestPick) earned += weight;
  }
  assert.ok((await text(".lr-breakdown")).includes(earned+" of "+possible+" possible points"));
  for(const [name,day] of odds) {
    const row=breakdown.find(s=>s.includes(name));
    const outcomes=details.filter((_,i)=>pairs[i]===name);
    const days=outcomes.filter(line=>line.includes("Day drawn")).length;
    assert.ok(row.includes(days+" Day · "+(outcomes.length-days)+" Night"));
    assert.ok(row.includes(day===50?"50/50":day>50?day+"% Day":(100-day)+"% Night"));
  }
  assert.deepEqual(
    [...odds.values()].sort((a, b) => a - b),
    [10, 15, 30, 40, 50, 70, 90, 95],
  );
  assert.equal(
    await text(".mark strong"),
    String(Math.round((100 * earned) / possible)),
  );
  assert.deepEqual(
    (await page.locator(".score-stats b").allTextContents()).slice(1),
    [matches + " / 77", "5.0/10", "1"],
  );
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    width + "px summary",
  );
}

async function safe({ page, step, click, press, text, fits }) {
  const angle = async (selector) =>
    Number(
      (await page.locator(selector).getAttribute("transform")).match(
        /rotate\(([^ ]+)/,
      )[1],
    );
  const hand = () => angle(".lr-hand");
  const target = () => angle(".lr-dial > g[transform]:not(.lr-hand)");
  await fits(".lr-stop");
  await fits(".lr-finish");
  await click(".lr-finish");
  assert.equal(await page.locator(".game-personal").count(),0);
  await click(".launch");
  const original = [await target(), await hand()];
  await press("1");
  assert.equal(await text(".lr-display"), "Miss");
  await step(1010);
  assert.deepEqual([await target(), await hand()], original);
  await step(600000);
  assert.equal(await text(".clock-label"), "");
  assert.equal(await text(".lr-display"), "Pin 1");
  await page.locator(".lr-finish").focus();
  await press("Space");
  assert.equal(await text(".mark strong"), "0");
  assert.equal(await page.locator(".round-row").count(), 1);
  await click("[data-replay]");
  const start = [await target(), await hand()];
  async function hit(pin) {
    const lock = Math.floor(pin / 2);
    const period = 2200 - 70 * lock;
    const origin = await hand();
    const distance = (await target()) - origin;
    assert.equal(Math.sign(distance), pin % 2 ? -1 : 1);
    if (pin === 0) {
      await press("Escape");
      await step(4500);
      assert.equal(await hand(), origin);
      await press("Escape");
    }
    const second = pin % 3 === 0;
    // Pick the millisecond closest to the middle of the rendered target.
    let bestTime=0, smallest=Infinity;
    for(let ms=0;ms<=period;ms++) {
      const offset=Math.abs(dialTravel(lock+1, ms/period)-Math.abs(distance));
      if(offset<smallest) {bestTime=ms; smallest=offset;}
    }
    await step(bestTime+(second ? period : 0));
    assert.equal(await text(".lr-turn"), "of 2");
    if (pin % 3 === 0) await press("Space");
    else if (pin % 3 === 1) await click(".lr-stop");
    else await press("1");
    assert.equal(await text(".lr-display"), pin % 2 ? "Unlocked" : "Pin set");
    assert.equal(await page.locator(".lr-hit").count(), pin + 1);
    await step(1010);
  }
  for(let i=0;i<3;i++)await hit(i);
  await press("1");
  assert.equal(await text(".lr-display"), "Miss");
  assert.match(await text(".lr-stop-note"), /Back to level 1/);
  assert.equal(await page.locator(".lr-hit").count(), 0);
  await step(1010);
  assert.equal(await text(".lr-readout"), "LEVEL 01");
  assert.equal(await text(".lr-display"), "Pin 1");
  assert.deepEqual([await target(), await hand()], start);
  await hit(0);
  await click(".lr-finish");
  assert.equal(await text(".mark strong"), "10");
  assert.match(await text(".recap-card"), /0 of 1 previously missed pin/);
  assert.deepEqual((await page.locator(".score-stats b").allTextContents()).slice(0,3), [
    "0", "3 / 30", "4 / 5"
  ]);
  await click("[data-replay]");
  const first = await target();
  for(let i=0;i<2;i++) {
    await press("1");
    await step(1010);
  }
  for (let pin = 0; pin < 30; pin++) await hit(pin);
  assert.equal(await text(".run-status"), "Set 2");
  assert.equal(await text(".lr-readout"), "LEVEL 01");
  assert.notEqual(await target(), first);
  await click(".lr-finish");
  assert.equal(await text(".mark strong"), "100");
  assert.equal(await page.locator(".round-row").count(), 32);
  assert.match(await text(".recap-card"), /1 of 1 previously missed pin/);
}
try {
  await Promise.all(
    [360, 1280].flatMap((width) => [
      exercise("Daybreak", width, daybreak),
      exercise("Pin Point", width, safe),
    ]),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
