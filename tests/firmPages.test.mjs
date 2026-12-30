import assert from "node:assert/strict";
import test from "node:test";
import { lawFacts } from "../lib/lawFacts.ts";
import { lawFirms } from "../lib/lawRoutes.ts";
test("Firm directory uses cited figures and programme-specific dates", () => {
  for (const firm of lawFirms) assert.ok(lawFacts[firm.name], firm.name);
  for (const data of Object.values(lawFacts)) {
    assert.ok(data.focus && data.office);
    if (data.pay.length) {
      assert.ok(data.pay[1] >= data.pay[0]);
      assert.ok(data.source.startsWith("https://"));
    }
    for (const [label, date, source] of data.deadlines) {
      assert.ok(label);
      assert.equal(new Date(date).toISOString().slice(0, 10), date);
      assert.equal(new URL(source ?? data.source).protocol, "https:");
    }
  }
});
