import { test } from "node:test";
import assert from "node:assert/strict";
import {
  configuredSite,
  legacyPageRedirect,
  publicOrigin,
} from "../lib/site.ts";

test("Old bookmarks open the same public page on Internity Prep", () => {
  const host = "internity-one.vercel.app";
  const url = new URL("https://" + host + "/mocks?mode=video&role=quant&set=5");
  for (const verb of ["GET", "HEAD"]) {
    assert.equal(
      legacyPageRedirect(host, verb, url)?.href,
      "https://www.internityprep.com/mocks?mode=video&role=quant&set=5",
    );
  }
  for (const other of [
    null,
    "www.internityprep.com",
    "localhost:3210",
    "internity-preview.vercel.app",
    "internity-one.vercel.app.example",
  ]) {
    assert.equal(legacyPageRedirect(other, "GET", url), null);
  }
  assert.equal(legacyPageRedirect(host, "POST", url), null);
  for (const route of ["/api/stripe/webhook", "/_next/static/app.js"]) {
    assert.equal(legacyPageRedirect(host, "GET", new URL(route, url)), null);
  }
  url.pathname = "//another.example/a";
  assert.equal(
    legacyPageRedirect(host, "GET", url)?.origin,
    "https://www.internityprep.com",
  );
});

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
