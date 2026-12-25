// Run against the local practice preview with node tests/decisions-circuit.mjs.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "chrome", headless: true });
const problems = [];
async function exercise(name, width, height) {
  const page = await browser.newPage({
    baseURL: process.env.TEST_BASE_URL || "http://127.0.0.1:3210",
    viewport: { width, height },
    hasTouch: true,
  });
  page.setDefaultTimeout(10000);
  page.on("pageerror", (e) => problems.push(name + ": " + e.message));
  const css = (selector) => page.locator(selector);
  const text = (selector) => css(selector).textContent();
  const press = (key) => page.keyboard.press(key);
  const mobile = width < 500;
  const balloon = name === "Air Reserve";
  const pick = (left) =>
    mobile
      ? css(left ? "[data-first]" : "[data-last]").tap()
      : press(left ? "1" : "0");
  const fit = async () => {
    const box = await page.evaluate(() => {
      const rect = document
        .querySelector(".dec-act button")
        .getBoundingClientRect();
      return {
        scroll: document.documentElement.scrollWidth,
        bottom: rect.bottom,
        clipped: [
          ...document.querySelectorAll(
            ".dec-act button,.dec-price,.dec-board,.dec-match,.dec-readout",
          ),
        ]
          .filter((el) => el.scrollWidth > el.clientWidth + 1)
          .map((el) => el.className),
      };
    });
    assert.ok(
      box.scroll <= width + 1 &&
        box.bottom <= height + 1 &&
        !box.clipped.length,
      name + " " + width + " " + JSON.stringify(box),
    );
  };
  try {
    await page.goto("/games?game=" + encodeURIComponent(name));
    if(!balloon) {
      await css(".dec-guide summary").click();
      assert.equal(await css(".dec-guide tbody tr").count(),10);
      assert.match(await text(".dec-guide tbody tr:first-child"),/Royal flush.*0\.0032%/s);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
      await css(".dec-guide summary").click();
    }
    await css(".launch").click();
    await css(".dec-wrap").waitFor();
    await fit();
    await press("Escape");
    await css("[data-resume]").waitFor();
    await press("1");
    await press("Escape");
    assert.ok(await css("[data-first]").isVisible());
    if (balloon) {
      // Trigger a burst after the two guaranteed pumps, then avoid random
      // bursts to compare the optimal stopping policy against banking early.
      await page.evaluate(() => {
        Math.random = () => 0;
      });
    }
    let expected = 0;
    for (let round = 0; round < 10; round++) {
      assert.match(
        await text(".run-label"),
        new RegExp(" " + (round + 1) + " of 10"),
      );
      if (balloon) {
        assert.ok(await css("[data-last]").isDisabled());
        await press("0");
        assert.equal(await text(".dec-big"), "0");
        const step = Number(
          (await text(".dec-why")).match(/(\d+) percentage/)[1],
        );
        await pick(true);
        assert.equal(await text(".dec-big"), "10");
        assert.equal(await text(".dec-gauge strong"), "0%");
        await pick(true);
        assert.equal(await text(".dec-big"), "20");
        assert.equal(await text(".dec-gauge strong"), step + "%");
        if (round === 0) {
          await pick(true);
          assert.equal(await text(".dec-big"), "Pop!");
          assert.match(await text(".dec-tag"), /100\/100/);
          await page.evaluate(() => {
            Math.random = () => 0.999;
          });
        } else if (mobile) {
          await pick(false);
          assert.match(await text(".dec-tag"), /^Banked/);
          assert.doesNotMatch(await text(".dec-tag"), /100\/100/);
        } else {
          // Compute expected payouts independently for every stopping count.
          let survival = 1,
            best = 0,
            highest = 0;
          for (let n = 1; n <= 52; n++) {
            survival *= 1 - Math.max(0, Math.min(1, ((n - 2) * step) / 100));
            if (n * survival > highest) {
              highest = n * survival;
              best = n;
            }
          }
          for (let i = 2; i < best; i++) await pick(true);
          await pick(false);
          assert.equal(await text(".dec-big"), "+" + best * 10);
          assert.match(await text(".dec-tag"), /100\/100/);
        }
        expected += Number((await text(".dec-tag")).match(/(\d+)\/100/)[1]);
      } else {
        assert.equal(
          await css(".dec-card[role=img]:not(.dec-hidden)").count(),
          6,
        );
        assert.equal(await css(".dec-seat:last-child .dec-hidden").count(),2);
        assert.equal(await text(".dec-seat:last-child > span"),"Hidden");
        const [pot, cost] = await css(".dec-price b").allTextContents();
        if (mobile) await css(".dec-count").tap();
        else {
          await css(".dec-count").focus();
          await press(round % 2 ? "Space" : "Enter");
        }
        assert.equal(await css(".dec-hidden").count(),3);
        const [wins, ties, losses] = (await text(".dec-odds span"))
          .match(/\d+/g)
          .map(Number);
        assert.equal(wins + ties + losses, 45540);
        const call =
          (wins + ties / 2) / 45540 > Number(cost) / (Number(pot) + Number(cost));
        const bad = mobile && round % 2 === 1;
        await pick(bad ? !call : call);
        expected += bad ? 0 : 100;
        assert.match(
          await text(".dec-odds strong"),
          bad ? /Better play.*\s0\/100/ : /Correct.*100\/100/,
        );
        const cards = await css(".dec-card").evaluateAll((all) =>
          all.map((el) => el.getAttribute("aria-label")),
        );
        assert.equal(cards.length, 9);
        assert.equal(new Set(cards).size, 9);
        assert.ok(!cards.includes("River hidden"));
        assert.equal(await css(".dec-hidden").count(),0);
      }
      await fit();
      const summary=css(".dec-wrap .dec-explain summary");
      if(round===0) {
        await summary.focus();
        await press("Enter");
        assert.equal(await css(".dec-wrap .dec-explain[open]").count(),1);
        assert.match(await text(".dec-wrap .dec-explain"),balloon?/100 balloons.*survive/s:/45,540.*average share/s);
        await press("Enter");
        await css("[data-next]").focus();
      }
      if (mobile) await css("[data-next]").tap();
      else await press("Enter");
    }
    assert.equal(Number(await text(".mark strong")), Math.round(expected / 10));
    assert.equal(await css(".round-row").count(), 10);
    assert.equal(await css(".round-row .dec-explain").count(),10);
    console.log(
      name,
      width + "px",
      Math.round(expected / 10) + "/100, ten rounds",
    );
  } finally {
    await page.close();
  }
}
try {
  for (const [width, height] of [
    [320, 568],
    [360, 740],
    [1280, 720],
  ]) {
    for (const name of ["Air Reserve", "River Call"])
      await exercise(name, width, height);
  }
  assert.deepEqual(problems, []);
} finally {
  await browser.close();
}
