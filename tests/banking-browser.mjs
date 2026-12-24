// Run against the existing local preview with node tests/banking-browser.mjs.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const baseURL = "http://127.0.0.1:3210";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
const sets = [
  ["interview", "IB interviews", null],
  ["maths", "Deal maths", [1, 2, 0, 3, 1]],
  ["judgement", "Workplace judgement", [2, 0, 3, 1, 2]],
];

async function fits(page) {
  const issues = await page.evaluate(() => {
    const controls = [
      ...document.querySelectorAll(
        "main a,main button,main textarea,main label",
      ),
    ];
    return controls
      .filter((el) => {
        const box = el.getBoundingClientRect();
        return (
          !box.width ||
          box.left < -1 ||
          box.right > innerWidth + 1 ||
          el.scrollWidth > el.clientWidth + 2
        );
      })
      .map((el) => el.textContent);
  });
  assert.deepEqual(issues, [], page.url());
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
}

async function exercise([drill, label, answers], width) {
  const page = await browser.newPage({
    baseURL,
    viewport: { width, height: 740 },
  });
  page.setDefaultTimeout(8000);
  page.setDefaultNavigationTimeout(45000);
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/*", (route) =>
    new URL(route.request().url()).origin === baseURL
      ? route.continue()
      : route.abort(),
  );
  const sheet = page.locator("main section");
  const prompt = sheet.locator("h2");
  const action = (name) => sheet.getByRole("button", { name, exact: true });
  const previous = [];

  async function answer(index, credit, last) {
    const question = await prompt.textContent();
    if (previous[index])
      assert.equal(question, previous[index], "Retry order changed");
    else previous[index] = question;
    if (!answers) {
      const notes = sheet.getByRole("textbox");
      assert.equal(await notes.inputValue(), "");
      await notes.fill("Example response for question " + index);
      await action("Review answer").click();
      await sheet.locator("fieldset").waitFor();
      assert.ok(await notes.evaluate((el) => el.readOnly));
      assert.equal(
        await notes.inputValue(),
        "Example response for question " + index,
      );
      const boxes = sheet.getByRole("checkbox");
      assert.equal(await boxes.count(), 2);
      assert.equal(await sheet.locator("input:checked").count(), 0);
      for (let i = 0; i < credit; i++) await boxes.nth(i).check();
    } else {
      const options = sheet.locator("button[aria-pressed]");
      assert.equal(await options.count(), 4);
      assert.ok(await action("Check answer").isDisabled());
      const correct = answers[index];
      const choice = credit ? correct : (correct + 1) % 4;
      await options.nth(choice).click();
      assert.equal(
        await options.nth(choice).getAttribute("aria-pressed"),
        "true",
      );
      await action("Check answer").click();
      await sheet.locator("h3").waitFor();
      assert.equal(
        await options.nth(correct).getAttribute("data-outcome"),
        "correct",
      );
      assert.equal(
        await options.nth(choice).getAttribute("data-outcome"),
        credit ? "correct" : "miss",
      );
      assert.equal(
        await sheet.locator("button[aria-pressed]:enabled").count(),
        0,
      );
      assert.match(
        await sheet.locator("h3").textContent(),
        credit ? /^Correct/ : /^Answer/,
      );
    }
    assert.ok((await sheet.locator("h3 + p").innerText()).length > 40);
    await sheet.getByText(credit + " / 2 points", { exact: true }).waitFor();
    await fits(page);
    await action(last ? "View results" : "Next question").click();
  }

  try {
    await page.goto("/games/banking?drill=" + drill);
    assert.equal(
      await page.locator('main nav [aria-current="page"]').textContent(),
      label,
    );
    assert.equal(await page.locator("main nav a").count(), 3);
    assert.equal(
      await page.getByRole("link", { name: "All games" }).getAttribute("href"),
      "/games",
    );
    await fits(page);
    // Deliberately miss questions 2 and 4. The interview earns partial credit on 2.
    const marks = [2, answers ? 0 : 1, 2, 0, 2];
    for (let i = 0; i < marks.length; i++) await answer(i, marks[i], i === 4);
    assert.equal(await prompt.innerText(), (answers ? "60" : "70") + " / 100");
    assert.deepEqual(
      await sheet.locator("li b").allTextContents(),
      marks.map((n) => n + " / 2"),
    );
    await fits(page);
    await action("Retry missed (2)").click();
    await answer(1, 2, false);
    await answer(3, 0, true);
    assert.equal(await prompt.innerText(), "50 / 100");
    await action("Retry missed (1)").click();
    await answer(3, 2, true);
    assert.equal(await prompt.innerText(), "100 / 100");
    assert.equal(await sheet.getByText(/Retry missed/).count(), 0);
    await action("Replay set").click();
    assert.equal(await prompt.textContent(), previous[0]);
    assert.equal(
      await sheet.getByRole("progressbar").getAttribute("value"),
      "0",
    );
    assert.equal(await sheet.getByRole("progressbar").getAttribute("max"), "5");
    console.log(
      width,
      "px:",
      label,
      "answers, explanations, two retries and replay passed",
    );
  } finally {
    await page.close();
  }
}

try {
  for (const width of [360, 1280]) {
    for (const set of sets) await exercise(set, width);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
