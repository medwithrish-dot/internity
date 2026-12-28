// Run against a local dev server. Only the typed and spoken-practice paths are used.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { careers, planQuery } from "../lib/careerPaths.ts";
import { interviewFor } from "../app/plan/interview/questions.ts";

const prompts = careers.map(
  ({ id, name }) => interviewFor(id, name, "Example").prompt,
);
assert.equal(new Set(prompts.map((p) => p.prompt)).size, careers.length);
assert.equal(new Set(prompts.map((p) => p.followUp)).size, careers.length);
assert.ok(prompts.every((p) => p.criteria.length === 4));

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const width of [320, 1280]) {
    const p = await browser.newPage({
      baseURL: process.argv[2] ?? "http://127.0.0.1:3210",
      viewport: { width, height: 820 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(12000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const button = (name) => p.getByRole("button", { name, exact: true });
    const fits = async () => {
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "Overflow at " + width,
      );
    };
    const career = width < 500 ? "banking" : "software";
    const company = width < 500 ? "X".repeat(64) : "Practice & Co";
    const query = planQuery(career, company);
    await p.goto("/plan/interview" + query);
    await button("Start interview").waitFor();
    await fits();
    await button("Start interview").click();
    assert.ok((await p.locator("main").innerText()).includes(company));
    assert.doesNotMatch(await p.locator("main").innerText(), /of 5/);
    await fits();
    await button("Start answer").click();
    await button("Review answer").click();
    const finish = button("Finish question");
    assert.ok(await finish.isDisabled());
    if (width < 500) {
      await p.getByLabel("I practised aloud without saving an answer").check();
    } else {
      await p
        .getByLabel("Edit transcript")
        .fill("During a project I fixed a bug because a test failed.");
      await button("Try the same question again").click();
      await button("Start answer").click();
      await p
        .getByLabel("Your answer or transcript")
        .fill("I fixed the bug by writing a test that recreated the problem.");
      await button("Review answer").click();
      await p.getByText("Compare both takes").waitFor();
    }
    await fits();
    await p.locator("main fieldset input").first().check();
    await finish.click();
    await button("Start technical question").waitFor();
    const windowCookie = async () =>
      (await p.context().cookies()).find(
        (c) => c.name === "internity_video_pair",
      );
    const first = await windowCookie();
    assert.ok(first.httpOnly);
    assert.ok(Math.abs(first.expires - Date.now() / 1000 - 86400) < 90);
    await p.goto("/plan/interview?career=mechanical");
    await button("Start interview").click();
    await p.getByText("Free interview limit").waitFor();
    await p.goto("/plan/interview" + query);
    await button("Start interview").click();
    await p.getByText("2 of 2 · Technical").waitFor();
    await button("Start answer").click();
    await p
      .getByLabel("Your answer or transcript")
      .fill("I would test this assumption before proceeding.");
    await button("Review answer").click();
    await p.locator("main fieldset input").first().check();
    await button("Finish interview").click();
    await p.getByRole("heading", { name: "Interview complete" }).waitFor();
    await fits();
    assert.match(await p.locator("main").innerText(), /1 of 4 points covered/);
    const stored = await p.evaluate(
      (key) => localStorage.getItem(key),
      "internity.plan.v1." + career + "." + company.toLowerCase(),
    );
    assert.deepEqual(JSON.parse(stored), { video: true });
    for (const path of ["/plan", "/plan/assessment"]) {
      assert.ok(await p.locator(`main a[href="${path}${query}"]`).count());
    }
    assert.equal(
      (await windowCookie()).value.split(".")[1],
      first.value.split(".")[1],
    );
    await p.goto("/plan/interview?career=mechanical");
    await button("Start interview").click();
    await p.getByText(/finished both free questions/).waitFor();
    assert.deepEqual(errors, []);
    await p.close();
    console.log("Plan interview passed at " + width + "px");
  }
} finally {
  await browser.close();
}
