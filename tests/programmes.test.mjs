import assert from "node:assert/strict";
import test from "node:test";
import {
  listings,
  matchTracks,
  recordFor,
  programme,
  suggestedId,
  routes,
} from "../app/learn/sectors/index/catalogue.ts";
import { careers } from "../lib/careerPaths.ts";
test("UK application index retains every employer and routes each listing to an existing practice focus", () => {
  const counts = Array(8).fill(0);
  for (const sector of ["law", "engineering"]) {
    const all = listings[sector];
    assert.equal(all.length, sector === "law" ? 230 : 548);
    assert.equal(new Set(all.map((f) => f.slug)).size, all.length);
    for (const f of all) {
      assert.ok(f.tracks.length);
      assert.equal(recordFor(sector, f.name)?.slug, f.slug, f.name);
      for (const route of new Set(f.tracks.map((x) => x.route)))
        counts[route]++;
      for (const t of f.tracks) {
        assert.ok(routes[t.route] && t.route < 4 === (sector === "law"));
        assert.match(
          programme(t),
          /^https:\/\/app\.the-trackr\.com\/programme\/(group\/)?[a-z0-9]+\/[a-z0-9-]+$/,
        );
        assert.ok(
          careers.some(
            (c) => c.role === sector && c.id === suggestedId(sector, f, t),
          ),
          f.name,
        );
      }
    }
  }
  assert.deepEqual(counts, [133, 125, 48, 79, 501, 422, 215, 98]);
});
test("filters combine on the same programme", () => {
  const f = recordFor("law", "Ashurst");
  assert.ok(matchTracks(f, "ashurst", "0", "Watson Glaser").length);
  assert.equal(matchTracks(f, "", "2", "Watson Glaser").length, 0);
  assert.equal(
    recordFor("law", "Freshfields").name,
    "Freshfields Bruckhaus Deringer",
  );
});
