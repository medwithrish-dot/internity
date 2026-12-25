// Run with node tests/trader-browser.mjs against the local preview.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const baseURL = "http://127.0.0.1:3210";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
const counts = {
  estimate: 10,
  codes: 12,
  shapes: 16,
  switch: 16,
  digits: 12,
  windows: 12,
  batches: 12,
};

async function play(mode) {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 360, height: 740 },
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(4500);
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/*", (r) =>
    new URL(r.request().url()).origin === baseURL ? r.continue() : r.abort(),
  );
  const main = page.locator("main");
  const button = (name) =>
    main.getByRole("button", { name, exact: typeof name === "string" });
  const tap = (target) => target.evaluate((el) => el.click());
  const click = (name) => tap(button(name));
  const step = (n) => page.clock.fastForward(n);
  const press = (key) => page.keyboard.press(key);
  const scene = main.locator("section[data-phase]");
  const timer = main.getByRole("timer");
  const attached = (target) => target.waitFor({ state: "attached" });
  const total = counts[mode];
  const desk = mode === "windows" || mode === "batches";
  async function fits() {
    const failures = await main.evaluate((root) =>
      [...root.querySelectorAll("a,button,h2,p,[data-active],output")]
        .filter((el) => {
          if (!el.offsetWidth) return false;
          const rect = el.getBoundingClientRect();
          return (
            rect.left < 0 ||
            rect.right > innerWidth + 1 ||
            el.scrollWidth > el.clientWidth + 2
          );
        })
        .map((x) => x.textContent),
    );
    assert.deepEqual(failures, [], mode + " " + JSON.stringify(failures));
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  async function pause() {
    const before = await timer.textContent();
    await press("Escape");
    await attached(button("Resume"));
    await step(30000);
    assert.equal(await timer.count(), 0);
    await click("Resume");
    assert.equal(await timer.textContent(), before);
  }
  async function solveProduct(round) {
    const factors = (await scene.locator("h2").innerText())
      .match(/\d+/g)
      .map(Number);
    assert.equal(factors.length, 3);
    const product = factors.reduce((a, b) => a * b);
    if (round < 2) {
      assert.equal(product, [402408, 216648][round]);
      for (let i = 1; i <= 3; i++) {
        await click(new RegExp("Hint " + i));
        assert.equal(await scene.locator("p").count(), i);
      }
      const hints = await scene.locator("p").allTextContents();
      assert.match(hints[0], /bounds/);
      assert.match(hints[1], /underestimate/);
      assert.match(hints[2], /end in 8/);
      await fits();
    }
    const options = await scene.locator("button span").allTextContents();
    const idx = options.indexOf(product.toLocaleString("en-GB"));
    assert.ok(idx >= 0);
    if (round % 2) await press(String(idx + 1));
    else await tap(scene.locator("button").nth(idx));
  }
  async function solveDigits(round) {
    const count = 4 + (round % 4);
    const stream = [];
    for (let n = 0; n < count; n++) {
      await step(n === 0 ? 525 : 650);
      const val = await scene.locator("[aria-live]").innerText();
      assert.match(val, /^\d$/);
      stream.push(val);
    }
    await step(800);
    await attached(scene.locator("output"));
    assert.equal(await button("Submit digits").isEnabled(), false);
    if (!round) {
      await click("1");
      await click("Delete last digit");
      assert.doesNotMatch(await scene.locator("output").innerText(), /1/);
      await fits();
    }
    const answer =
      round < 4 ? stream : round < 8 ? stream.reverse() : stream.sort();
    for (const d of answer)
      if (round % 2) await press(d);
      else await click(d);
    assert.equal(await scene.locator("output").innerText(), answer.join(""));
    if (round % 2) await press("Enter");
    else await click("Submit digits");
  }
  async function solveDesk() {
    // Each wave staggers the four target centres by 950 ms with up to 139 ms of jitter.
    let elapsed = 0;
    for (let i = 0; i < total; i++) {
      const centre = Math.floor(i / 4) * 7100 + 3320 + (i % 4) * 950;
      await step(centre - elapsed);
      elapsed = centre;
      const ready = main.locator('button[data-state="Ready"]');
      await attached(ready);
      if (!i) {
        await fits();
        await pause();
      }
      const k = await ready.locator("kbd").innerText();
      if (i % 2) await press(k);
      else await tap(ready);
      assert.equal(
        await main
          .locator("button[data-state]")
          .nth(Number(k) - 1)
          .getAttribute("data-state"),
        "Hit",
      );
    }
    await step(500);
  }
  async function solveBinary() {
    await step(mode === "shapes" ? 1050 : 600);
    await attached(scene.locator("kbd").first());
    assert.deepEqual(await scene.locator("kbd").allTextContents(), ["1", "0"]);
    await press("2");
    assert.equal(await scene.getAttribute("data-phase"), "answer");
    let yes;
    if (mode === "shapes") {
      yes =
        (await scene.locator("[data-symbol]").getAttribute("data-symbol")) ===
        "Ring";
    } else {
      const active = scene.locator("[data-active=true]");
      const rows = await active.locator("span").allTextContents();
      if (rows.length) yes = rows[0] === rows[1];
      else {
        const [a, b, sum] = (await active.innerText())
          .match(/\d+/g)
          .map(Number);
        yes = a + b === sum;
      }
    }
    await press(yes ? "1" : "0");
  }
  try {
    const epoch = Date.UTC(2026, 0, 1);
    await page.clock.install({ time: epoch });
    await page.goto("/games/markets/trader?drill=" + mode, { timeout: 45000 });
    const start = mode === "estimate" ? "Practise with hints" : "Start drill";
    await attached(button(start));
    await fits();
    await page.clock.pauseAt(epoch + 3600000);
    await click(start);
    await attached(timer);
    if (desk) await solveDesk();
    else
      for (let i = 0; i < total; i++) {
        await attached(scene);
        if (!i) {
          await pause();
          await fits();
        }
        if (mode === "estimate") await solveProduct(i);
        if (mode === "digits") await solveDigits(i);
        if (mode === "shapes" || mode === "switch") await solveBinary();
        if (mode === "codes") {
          await step(500);
          const code = await scene.locator("h2 + div").first().innerText();
          assert.match(code, /^[A-Z2-9]{7}$/);
          if (!i) await fits();
          const choices = await scene.locator("button span").allTextContents();
          assert.equal(new Set(choices).size, 4);
          await press(String(choices.indexOf(code) + 1));
        }
        await attached(scene.locator("h3"));
        assert.equal(
          await timer.innerText(),
          "100/100",
          mode + " round " + (i + 1),
        );
        if (!i) await fits();
        await click(i === total - 1 ? "See results" : "Next round");
      }
    await attached(button("Play again"));
    assert.equal(await main.locator("h2").innerText(), "100 / 100");
    await tap(main.locator("summary"));
    assert.equal(await main.locator("details b").count(), total);
    await fits();
    if (mode === "estimate") {
      await click("Instructions");
      await click(/^Timed/);
      await attached(timer);
      assert.equal(await button(/Hint/).count(), 0);
      await step(20100);
      await attached(scene.locator("h3"));
      assert.equal(await timer.innerText(), "0/100");
      assert.match(await scene.innerText(), /Time up/);
    } else if (desk) {
      await click("Play again");
      await attached(timer);
      await step(2470);
      const first = main.locator("button[data-state]:enabled").first();
      await tap(first);
      await attached(main.locator("[data-state=Early]"));
      await step(22000);
      await main.getByText("12 / 12 closed").waitFor({ state: "attached" });
      await step(500);
      await attached(button("Play again"));
      assert.equal(await main.locator("h2").innerText(), "0 / 100");
    }
    console.log(mode, "passed", total, "rounds on 360px");
  } catch (e) {
    errors.push(
      mode + ": " + e.stack + " " + (await main.innerText()).slice(-500),
    );
    console.error(errors.at(-1));
  } finally {
    await page.close();
  }
}
try {
  const modes = Object.keys(counts);
  await Promise.all(
    [0, 1, 2].map(async () => {
      while (modes.length) await play(modes.shift());
    }),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
