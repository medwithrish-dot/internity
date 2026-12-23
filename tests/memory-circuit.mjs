// Run against the local preview with node tests/memory-circuit.mjs.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "chrome", headless: true });
const problems = [];
const games = ["Beacon Trail", "Bloom Map", "Night Watch"];

async function exercise(name, width) {
  const page = await browser.newPage({
    baseURL: "http://127.0.0.1:3210",
    viewport: { width, height: 740 },
  });
  page.setDefaultTimeout(10000);
  page.on("pageerror", error => problems.push(name + ": " + error.message));
  const trail = name === "Beacon Trail";
  const torches = name === "Night Watch";
  const initial = trail ? 5 : 4;
  const view = page.locator(".mem-view");
  const cells = page.locator(".mem-cell");
  // Advance to each cue without rendering the timer at 60 fps for the entire run.
  const step = ms => page.clock.fastForward(ms);
  const click = locator => locator.evaluate(button => button.click());
  const phase = () => view.getAttribute("data-phase");
  // Read positions and directions from the rendered board, never the generator.
  const shown = () => cells.evaluateAll(buttons =>
    buttons.flatMap((button, index) => {
      if (button.dataset.state !== "shown") return [];
      const angle = button.querySelector(".mem-torch g")?.getAttribute("transform");
      return [{ index, angle }];
    }),
  );

  async function study(size) {
    const side = trail ? 4 : torches || size <= 12 ? 5 : size <= 18 ? 6 : 7;
    const count = side * side;
    assert.equal(await phase(), "watch");
    assert.equal(await cells.count(), count);
    // Verify the rendered rows and columns, not just the number of buttons.
    const layout = await cells.evaluateAll(buttons =>
      ["left", "top"].map(axis =>
        new Set(buttons.map(button => Math.round(button.getBoundingClientRect()[axis]))).size,
      ),
    );
    assert.deepEqual(layout, [side, side], name + " at span " + size);
    assert.equal(await page.locator(".mem-cell:enabled").count(), 0);
    await step(700); // Includes the 520 ms lead-in.
    const targets = [];
    if (trail) {
      for (let i = 0; i < size; i++) {
        const frame = await shown();
        assert.equal(frame.length, 1, "Exactly one lit square per flash");
        targets.push(frame[0].index);
        await step(670);
      }
    } else {
      const before = await shown();
      assert.equal(before.length, size);
      assert.equal(await cells.locator(torches ? ".mem-torch" : ".mem-bloom").count(), size);
      await step(torches ? 2300 + 200 * size : 1750 + 170 * size);
      targets.push(...before.map(item => item.index));
      if (torches) {
        await checkBlank();
        const after = await shown();
        assert.deepEqual(after.map(item => item.index), targets);
        assert.ok(before.every(item => item.angle));
        const turned = before.filter((item, i) => after[i].angle !== item.angle);
        assert.equal(turned.length, 1, "Only one torch should turn");
        const changed = turned[0].index;
        return { answer: [changed], wrong: targets.find(i => i !== changed) };
      }
    }
    assert.equal(new Set(targets).size, size);
    await checkBlank();
    assert.deepEqual(await shown(), []);
    // A later correct square is still a wrong first move in Beacon Trail.
    if (trail) return { answer: targets, wrong: targets[1] };
    const wrong = Array.from({ length: count }, (_, i) => i).find(i => !targets.includes(i));
    return { answer: targets.reverse(), wrong };
  }

  async function checkBlank() {
    assert.equal(await phase(), "watch");
    assert.deepEqual(await shown(), []);
    assert.equal(await cells.locator(".mem-bloom, .mem-torch").count(), 0);
    assert.equal(await page.locator(".mem-cell:enabled").count(), 0);
    await step(600);
    assert.equal(await phase(), "play");
    assert.ok(await page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth &&
      document.querySelector(".mem-board").getBoundingClientRect().bottom <= innerHeight,
    ), name + " board must fit " + width + "px");
  }

  async function completeBloomMap() {
    await click(page.locator("[data-replay]"));
    async function clear(size) {
      const { answer } = await study(size);
      await cells.evaluateAll((buttons, indices) => {
        for (const index of indices) buttons[index].click();
      }, answer);
      assert.equal(await phase(), "pass", "Clear " + size + " flowers");
      await step(1130);
    }

    for (let size = 4; size <= 12; size++) await clear(size);
    // Miss immediately after the first expansion. The next two levels should
    // shrink to 5×5 then expand again to 6×6, keeping just one life.
    const { wrong } = await study(13);
    await click(cells.nth(wrong));
    assert.equal(await phase(), "miss");
    const retry = page.locator(".mem-advance");
    assert.match(await retry.textContent(), /Retry.*12/);
    await click(retry);
    assert.equal(await page.locator(".run-status").textContent(), "1 life");
    for (let size = 12; size <= 25; size++) await clear(size);

    assert.equal(await page.locator(".mark strong").textContent(), "100");
    const awards = await page.locator(".round-row strong").allTextContents();
    assert.equal(awards.length, 24);
    assert.equal(awards[9], "0/100");
    assert.equal(awards.filter(mark => mark === "0/100").length, 1);
    assert.equal(awards.at(-1), "100/100");
    console.log("Bloom Map 360 px: 5×5 → 6×6 → 5×5 → 6×6 → 7×7, 25 flowers and 100 points");
  }

  try {
    const epoch = Date.UTC(2026, 0, 1);
    await page.clock.install({ time: epoch });
    await page.goto("/games?game=" + encodeURIComponent(name));
    await page.locator(".launch").waitFor();
    await page.clock.pauseAt(epoch + 3600000);
    await click(page.locator(".launch"));
    const { answer } = await study(initial);
    if (width > 360) {
      // First arrow focuses the first enabled cell. Later arrows skip blanks.
      const target = answer.shift();
      const position = await cells.evaluateAll((buttons, index) =>
        buttons.filter(button => !button.disabled).indexOf(buttons[index]), target);
      assert.ok(position >= 0);
      for (let i = 0; i <= position; i++) await page.keyboard.press("ArrowRight");
      assert.ok(await cells.nth(target).evaluate(cell => cell === document.activeElement));
      await page.keyboard.press("Enter");
    }
    for (const index of answer) await click(cells.nth(index));
    assert.equal(await phase(), "pass");
    await step(1130);

    for (const size of [initial + 1, initial]) {
      const { wrong } = await study(size);
      await click(cells.nth(wrong));
      assert.equal(await phase(), "miss");
      assert.match(await cells.nth(wrong).getAttribute("data-state"), /^bad/);
      const next = page.locator(".mem-advance");
      if (size > initial) {
        assert.equal(await page.locator(".run-status").textContent(), "1 life");
        assert.match(await next.textContent(), new RegExp("Retry.*" + initial));
      } else {
        assert.match(await next.textContent(), /See results/);
      }
      await click(next);
    }

    const points = Number(await page.locator(".mark strong").textContent());
    assert.ok(points > 0 && points < 100);
    const awards = await page.locator(".round-row strong").allTextContents();
    assert.equal(awards.length, 3);
    assert.notEqual(awards[0], "0/100");
    assert.deepEqual(awards.slice(1), ["0/100", "0/100"]);
    await click(page.locator(".recap-card summary"));
    const reviews = page.locator(".mem-review");
    assert.equal(await reviews.count(), 2);
    assert.equal(await reviews.locator("[data-state^=bad]").count(), 2);
    assert.equal(await reviews.locator("[data-state=answer]").count(),
      trail || torches ? 2 : initial * 2 + 1);
    if (torches) {
      for (const review of await reviews.all()) {
        const angles = await review.locator(".mem-turn g").evaluateAll(
          beams => beams.map(beam => beam.getAttribute("transform")),
        );
        assert.equal(new Set(angles).size, 2);
      }
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    console.log(name, width, "px: reveal, recall, level changes, two misses and results passed");
    if (name === "Bloom Map" && width === 360) await completeBloomMap();
  } finally {
    await page.close();
  }
}

try {
  for (const width of [360, 1280]) {
    for (const game of games) await exercise(game, width);
  }
  assert.deepEqual(problems, []);
} finally {
  await browser.close();
}
