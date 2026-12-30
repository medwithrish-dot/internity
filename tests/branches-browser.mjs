import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://127.0.0.1:3210";
const b = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await b.newPage({ viewport: { width: 375, height: 800 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(base + "/", { waitUntil: "networkidle" });
  const careers = p.getByRole("combobox", { name: "Career", exact: true });
  await careers.fill("law");
  await p.getByRole("option", { name: "Commercial law" }).waitFor();
  await p.getByRole("option", { name: "International arbitration" }).waitFor();
  await careers.fill("engineering");
  await p.getByRole("option", { name: "Robotics & control" }).waitFor();
  await careers.fill("pensions");
  await careers.press("Enter");
  await p.locator('#career input[name="company"]').fill("WTW");
  await p.getByRole("option", { name: "WTW", exact: true }).click();
  await p.getByRole("button", { name: "Get my plan" }).click();
  await p.getByText("What does this specialism involve?").click();
  await p.getByText(/Help pension trustees/).waitFor();
  await p.getByRole("link", { name: "Tailor your CV", exact: true }).click();
  await p.waitForURL("**/learn/cv**");
  await p.waitForLoadState("networkidle");
  assert.ok((await p.locator("main").innerText()).includes("scheme funding"));
  await p.goto(base + "/plan/assessment?career=pensions&company=WTW", {
    waitUntil: "networkidle",
  });
  await p.getByRole("button", { name: "Start assessment" }).click();
  await p.getByText("Scheme shortfall", { exact: true }).waitFor();
  assert.deepEqual(errors, []);
  console.log("Role plan, CV and assessment passed");
} finally {
  await b.close();
}
