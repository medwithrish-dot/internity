import test from "node:test";
import assert from "node:assert/strict";
import {
  employerOptions,
  searchEmployers,
  employerRoutes,
} from "../lib/employerSearch.ts";
import {
  listings,
  recordFor,
  guideFor,
} from "../app/learn/sectors/index/catalogue.ts";
test("Sector suggestions include the complete employer indexes and firm groups", () => {
  for (const sector of ["law", "engineering"]) {
    const options = employerOptions(sector, []);
    assert.ok(options.length >= listings[sector].length - 2);
    if (sector === "law") {
      assert.equal(searchEmployers(options, "Magic Circle", true).length, 5);
      assert.ok(searchEmployers(options, "US firms", true).length >= 25);
      for (const term of ["Slaughter & May", "slaughter and may"]) {
        assert.equal(
          searchEmployers(options, term, true)[0],
          "Slaughter and May",
        );
        assert.ok(recordFor(sector, term).tracks.some((t) => t.route === 3));
        assert.ok(guideFor(sector, term));
      }
    }
  }
  assert.ok(employerOptions("banking", []).length > 700);
  assert.ok(employerOptions("software", []).length > 400);
  assert.ok(employerRoutes("banking", "Goldman Sachs").length);
  assert.deepEqual(employerRoutes("software", "Unknown company"), []);
});
