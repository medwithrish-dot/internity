import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import {
  shortest,
  codes,
  traits,
  matches,
  combine,
  operators,
  token,
} from "../app/games/markets/puzzles/logic.ts";

function solve(list, target) {
  if (list.length === 1) return list[0].n === target * list[0].d ? [] : null;
  for (const [i, a] of list.entries())
    for (const [j, b] of list.entries())
      if (i !== j)
        for (const op of operators) {
          const t = combine(a, op, b);
          if (!t) continue;
          const tail = solve(
            [...list.filter((_, n) => n !== i && n !== j), t],
            target,
          );
          if (tail) return [[i, op, j], ...tail];
        }
}
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
async function play(drill, width) {
  const page = await browser.newPage({
    baseURL: "http://127.0.0.1:3210",
    viewport: { width, height: 780 },
  });
  page.setDefaultTimeout(12000);
  page.on("pageerror", (e) => errors.push(e.message));
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const fits = async () =>
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      drill + " overflow",
    );
  try {
    await page.goto("/games/markets/puzzles?drill=" + drill);
    await click("Start game");
    await page.getByText("Round 1 of 5").waitFor();
    for (let round = 0; round < 5; round++) {
      await fits();
      if (drill === "stacks") {
        const layout = await page
          .locator("[aria-label^='Bay ']")
          .evaluateAll((els) =>
            els.map((el) =>
              [...el.querySelectorAll("[data-crate]")]
                .map((e) => e.dataset.crate)
                .join(""),
            ),
          );
        const route = shortest(layout.slice(0, 3), layout.slice(3));
        const bay = (i) =>
          page.locator("button[aria-label^='Bay ']").nth(i).click();
        if (!round) {
          await bay(route[0][0]);
          await bay(route[0][1]);
          await click("Undo");
        }
        for (const [from, to] of route) {
          await bay(from);
          await bay(to);
        }
      } else if (drill === "target") {
        const tokens = page.locator("[data-token]");
        const goal = Number(
          await page.locator("main strong").first().textContent(),
        );
        const values = (await tokens.allTextContents()).map(Number);
        if (!round) {
          await tokens.nth(0).click();
          await click("+");
          await tokens.nth(1).click();
          await click("Reset");
          assert.equal(await tokens.count(), 4);
        }
        for (const [a, op, b] of solve(values.map(token), goal)) {
          await tokens.nth(a).click();
          await click(op);
          await tokens.nth(b).click();
        }
      } else {
        let remaining = codes;
        for (let n = 1; n <= 6; n++) {
          const guess = remaining[0];
          for (const [i, v] of guess.entries()) await click(traits[i][v]);
          await click("Guess " + n + " of 6");
          const count = Number(
            (await page.locator("main li b").last().textContent())[0],
          );
          if (count === 3) break;
          remaining = remaining.filter((x) => matches(x, guess) === count);
          assert.ok(remaining.length);
        }
      }
      await fits();
      await click(round === 4 ? "Review results" : "Next round");
    }
    if (drill !== "deduction")
      await page.getByText("100/100", { exact: true }).waitFor();
    await fits();
    await click("Play again");
    await page.getByText("Round 1 of 5").waitFor();
    console.log(drill, width, "px passed");
  } finally {
    await page.close();
  }
}
try {
  await Promise.all(["stacks", "target", "deduction"].map((d) => play(d, 360)));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
