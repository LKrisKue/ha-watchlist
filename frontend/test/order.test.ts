import assert from "node:assert/strict";
import { test } from "node:test";
import { moved, placeAt } from "../src/lib/order.ts";

test("moving to another place", () => {
  assert.deepEqual(moved(["a", "b", "c", "d"], 0, 2), ["b", "c", "a", "d"]);
  assert.deepEqual(moved(["a", "b", "c", "d"], 3, 0), ["d", "a", "b", "c"]);
});

test("a row changes places once its centre passes a neighbour's", () => {
  const rows = [0, 50, 100, 150].map((top) => ({ top, height: 50 }));
  assert.equal(placeAt(rows, 1, 75), 1);
  assert.equal(placeAt(rows, 1, 124), 1);
  assert.equal(placeAt(rows, 1, 126), 2);
  assert.equal(placeAt(rows, 1, 24), 0);
  assert.equal(placeAt(rows, 1, 9999), 3);
  assert.equal(placeAt(rows, 1, -9999), 0);
});
