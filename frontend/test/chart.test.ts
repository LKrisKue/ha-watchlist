import assert from "node:assert/strict";
import { test } from "node:test";
import { bounds, labelRange, labels, summarize, ticks } from "../src/lib/chart.ts";
import { createFormat, decimals } from "../src/lib/format.ts";
import type { Point } from "../src/shared/types.ts";

const plain = (s: string) => s.replace(/[\u00a0\u202f]/g, " ");

test("ticks are round and inside the range", () => {
  assert.deepEqual(ticks(103, 131).values, [110, 120, 130]);
  assert.deepEqual(ticks(0.00012, 0.00019).values, [0.00012, 0.00014, 0.00016, 0.00018]);
  assert.equal(ticks(5, 5).values.length, 1);
});

test("a flat line gets a range", () => {
  const [low, high] = bounds([1, 1, 1]);
  assert.ok(low < 1 && high > 1);
});

test("summary compares with the base and finds the largest decline", () => {
  const points: Point[] = [[1, 100], [2, 200], [3, 150], [4, 180], [5, 120], [6, 210]];
  const s = summarize(points, 105);
  assert.equal(s.change, 100);
  assert.equal(s.drawdown.toFixed(4), "-40.0000");
  assert.deepEqual([s.high, s.low], [210, 100]);
});

test("neighbouring labels differ", () => {
  const points: Point[] = Array.from({ length: 10 }, (_, i) => [i, 1]);
  assert.equal(labels(points, 5, () => "same").length, 1);
  assert.equal(labels(points, 5, String).length, 5);
});

test("small coins keep their digits", () => {
  const f = createFormat("de");
  assert.equal(decimals(0.00001234), 8);
  assert.equal(plain(f.price(0.00001234, "EUR")), "0,00001234 €");
  assert.equal(plain(f.price(46093, "EUR")), "46.093,00 €");
  assert.equal(plain(f.change(-0.4711)), "-0,47 %");
  assert.equal(plain(f.change(1.2)), "+1,20 %");
  assert.equal(f.axis(0.00014, 0.00002), "0,00014");
  assert.equal(f.axis(50000, 5000), "50.000");
  assert.equal(f.axis(2.5, 2.5), "2,5");
});

test("labels of a young year", () => {
  const until = (days: number): Point[] => [[0, 1], [days * 86400, 2]];
  assert.equal(labelRange(until(0.8), "ytd"), "1d");
  assert.equal(labelRange(until(6), "ytd"), "1w");
  assert.equal(labelRange(until(30), "ytd"), "1m");
  assert.equal(labelRange(until(200), "ytd"), "ytd");
  assert.equal(labelRange(until(0.8), "1y"), "1y");
});
