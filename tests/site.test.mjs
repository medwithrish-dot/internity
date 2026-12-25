import { test } from "node:test";
import assert from "node:assert/strict";
import { configuredSite, publicOrigin } from "../lib/site.ts";

test("The production host is canonical for old Internity URLs and previews stay private", () => {
  const before = process.env;
  try {
    process.env = {
      ...before,
      NODE_ENV: "production",
      VERCEL_ENV: "production",
      INTERNITY_LOCAL: "0",
    };
    for (const host of [
      "https://internity-one.vercel.app",
      "https://internityprep.com/",
      "https://www.internityprep.com/",
    ]) {
      process.env.NEXT_PUBLIC_SITE_URL = host;
      assert.equal(configuredSite(), "https://www.internityprep.com");
      assert.equal(publicOrigin(), configuredSite());
    }
    process.env.NEXT_PUBLIC_SITE_URL = "https://independent.example";
    assert.equal(publicOrigin(), "https://independent.example");
    process.env.NEXT_PUBLIC_SITE_URL = "https://internity-one.vercel.app";
    process.env.VERCEL_ENV = "preview";
    assert.equal(publicOrigin(), null);
    assert.equal(configuredSite(), process.env.NEXT_PUBLIC_SITE_URL);
    process.env.VERCEL_ENV = "production";
    process.env.INTERNITY_LOCAL = "1";
    assert.equal(publicOrigin(), null);
    delete process.env.NEXT_PUBLIC_SITE_URL;
    assert.equal(configuredSite(), undefined);
  } finally {
    process.env = before;
  }
});
