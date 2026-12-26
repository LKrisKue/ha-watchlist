import assert from "node:assert/strict";
import { test } from "node:test";
import { WatchlistStore } from "../src/shared/store.ts";
import type { HomeAssistant, Snapshot } from "../src/shared/types.ts";

const snapshot = (...ids: string[]): Snapshot => ({
  assets: ids.map((id) => ({ id, kind: "crypto", ref: id, symbol: id, name: id, quote: null, fetched: null })),
  currency: "EUR",
  view: { overview: "m", detail: "m" },
  can_edit: true,
});
const settle = () => new Promise((done) => setTimeout(done));

function connected(answer: (msg: Record<string, unknown>) => unknown) {
  const calls: Record<string, unknown>[] = [];
  const store = new WatchlistStore();
  store.connect({
    connection: { subscribeMessage: async () => () => {} },
    callWS: async (msg: Record<string, unknown>) => (calls.push(msg), answer(msg)),
  } as unknown as HomeAssistant);
  return { store, calls };
}

test("a chart is asked for once per snapshot", async () => {
  const { store, calls } = connected(() => ({ points: [[1, 1], [2, 2]], base: 1, currency: "EUR" }));
  store.handle(snapshot("a"));
  assert.equal(store.chart("a", "1m").loading, true);
  store.chart("a", "1m");
  await settle();
  assert.equal(store.chart("a", "1m").data?.points.length, 2);
  assert.equal(calls.length, 1);
  store.handle(snapshot("a"));
  // The old chart stays on screen while the new one is on its way
  assert.equal(store.chart("a", "1m").data?.points.length, 2);
  await settle();
  assert.equal(calls.length, 2);
});

test("a failed chart does not ask again and again", async () => {
  const { store, calls } = connected(() => { throw { code: "rate_limit" }; });
  store.handle(snapshot("a"));
  store.chart("a", "1m");
  await settle();
  assert.deepEqual(store.chart("a", "1m").error, { code: "rate_limit" });
  store.chart("a", "1m");
  assert.equal(calls.length, 1);
  store.retryChart("a", "1m");
  store.chart("a", "1m");
  assert.equal(calls.length, 2);
});

test("moving swaps neighbours and stops at the ends", async () => {
  const { store, calls } = connected(() => null);
  store.handle(snapshot("a", "b", "c"));
  await store.move("b", -1);
  await store.move("a", -1);
  assert.deepEqual(calls.map((c) => c.order), [["b", "a", "c"]]);
});
