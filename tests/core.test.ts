import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demo } from "../src/core.ts";
import { chartSVG } from "../src/grafico.ts";
test("demo compliance", () => {
  const s = demo();
  assert.equal(s.headline, "3/8");
  assert.deepEqual(s.kpi_values, ["3/8", "1", "2", "5"]);
  assert.equal(s.rows.length, 8);
  assert.equal(s.score, 33);
});
test("validation", () => {
  assert.throws(() => analyze({ items: [] }));
  assert.throws(() => analyze({ items: [{ name: "x", area: "a", status: "nope", due_in_days: 1 }] }));
});
test("grafico deterministic", () => {
  assert.equal(chartSVG(demo()), chartSVG(demo()));
  assert.ok(chartSVG(demo()).includes("#34d399"));
});
