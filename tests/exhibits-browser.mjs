// Run via node tests/exhibits-browser.mjs with a local preview on port 3210.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import {
  cases,
  solution,
  people,
  fields,
} from "../app/games/banking/exhibits/cases.ts";

function permutations(xs) {
  if (!xs.length) return [[]];
  return xs.flatMap((x) =>
    permutations(xs.filter((y) => y !== x)).map((rest) => [x, ...rest]),
  );
}
const groups = permutations([0, 1, 2, 3, 4]);
const valid = [];
for (const exp of groups) {
  const [steven, john, lucy, michael, mary] = exp.map(
    (i) => [0.5, 1, 2, 5, 10][i],
  );
  if (mary !== 5 || lucy <= mary || michael !== steven - 1 || michael <= john)
    continue;
  for (const level of groups) {
    if (level[exp.indexOf(0)] !== 1 || level[2] !== 0 || level[4] !== 3)
      continue;
    for (const reward of groups) {
      if (
        [0, 3].includes(reward[exp.indexOf(0)]) ||
        reward[2] !== 1 ||
        reward[4] !== 2
      )
        continue;
      const cash = reward.indexOf(0);
      if (level[cash] !== 4 || exp[cash] <= 1) continue;
      valid.push(people.map((_, i) => [level[i], exp[i], reward[i]]));
    }
  }
}
assert.deepEqual(valid, [solution]);
const answer = [2, 0, 3, 1, 2, 3, 0, 1, 2, 0, 3, 1, 2, 3, 1];
assert.deepEqual(
  cases.map((x) => x.answer),
  answer,
);
for (const item of cases)
  for (const pie of item.exhibit.pies ?? [])
    assert.equal(
      pie.shares.reduce((a, b) => a + b),
      100,
    );
const rows = (i) => cases[i].exhibit.tables[0].rows;
const spread = rows(2).map(
  ([, ...data]) => Math.max(...data) - Math.min(...data),
);
assert.equal(Math.max(...spread), 54);
assert.equal(rows(2)[spread.indexOf(54)][0], "A · 26–50");
assert.equal(rows(4)[0][2] * 12000, 7200);
const assets = rows(7).map((row) => Number(row[1].replace(",", "")));
assert.equal(Math.max(...assets) - Math.min(...assets), 7000);
assert.equal(Math.round((30000 * 10.5 + 37000 * 50) / 60.5), 35785);
assert.equal((5900000 * (6 - 5)) / 100, 59000);
assert.equal(6200000 * 0.1 - 5900000 * 0.06, 266000);
console.log("Unique logic solution and data checks passed");

const baseURL = "http://127.0.0.1:3210";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
try {
  await Promise.all(
    [360, 1280].map(async (width) => {
      const page = await browser.newPage({
        baseURL,
        viewport: { width, height: 740 },
        reducedMotion: "reduce",
      });
      page.setDefaultTimeout(6000);
      page.on("pageerror", (e) => errors.push(e.message));
      await page.route("**/*", (r) =>
        new URL(r.request().url()).origin === baseURL
          ? r.continue()
          : r.abort(),
      );
      await page.clock.install();
      await page.goto("/games/banking/exhibits", { timeout: 30000 });
      const main = page.locator("main");
      const button = (name) => main.getByRole("button", { name, exact: true });
      const start = async (name) => {
        await button(name).click();
        await main.locator("nav").waitFor();
      };
      async function fits() {
        const over = await main.evaluate((el) =>
          [...el.querySelectorAll("button,table,select")]
            .filter(
              (x) =>
                x.getBoundingClientRect().width &&
                (x.getBoundingClientRect().right > innerWidth + 1 ||
                  x.getBoundingClientRect().left < 0 ||
                  x.scrollWidth > x.clientWidth + 2),
            )
            .map((x) => [x.tagName, x.innerText]),
        );
        assert.deepEqual(
          over,
          [],
          width +
            " " +
            (await main.locator("h2").textContent()) +
            JSON.stringify(over),
        );
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
      }
      await fits();
      await start("Start untimed");
      await button("Zone A Personal 55%").click();
      assert.equal(
        await button("Zone C Personal 45%").getAttribute("aria-pressed"),
        "true",
      );
      for (let i = 0; i < answer.length; i++) {
        await main
          .getByRole("heading", {
            name: i + 1 + ". " + cases[i].prompt,
            exact: true,
          })
          .waitFor();
        await fits();
        const pick = main
          .locator("button[aria-pressed]")
          .filter({ has: page.locator("b") })
          .last();
        await pick.waitFor();
        const correct = button(
          "ABCD"[answer[i]] + " " + cases[i].options[answer[i]],
        );
        await correct.click();
        assert.equal(await correct.getAttribute("aria-pressed"), "true");
        await button("Next").click();
        if (!i) {
          await button("Previous").click();
          assert.equal(await correct.getAttribute("aria-pressed"), "true");
          await button("Next").click();
        }
      }
      await fits();
      await button("Steven Beginner blank").click();
      await button("Steven Beginner excluded").click();
      await button("Experience").click();
      await button("Language").click();
      await button("Steven Beginner match").waitFor();
      for (const [i, row] of solution.entries())
        for (const [j, n] of row.entries()) {
          await main
            .getByLabel(people[i] + " " + fields[j], { exact: true })
            .selectOption(String(n));
        }
      await fits();
      await button("Finish set").click();
      await button("Go back").click();
      await button("Finish set").click();
      await button("Submit answers").click();
      await main.getByRole("heading", { name: "100 / 100" }).waitFor();
      await main.locator("summary").nth(2).click();
      await fits();
      await button("Practise again").click();
      await start("Start timed");
      await button("A 30").click();
      await page.clock.fastForward(1201000);
      await main.getByRole("heading", { name: "0 / 100" }).waitFor();
      console.log(
        width,
        "px: full marks, interactions, logic grid and timed expiry passed",
      );
      await page.close();
    }),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
